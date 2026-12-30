format: 1
script: |
  # Quartic polynomials (later points not mirror images): one simple critical point mapped after 3 steps onto a fixed point, one mapped after 3 steps onto the same cycle.
  # Portrait (2,2)/2#28 of the census of quartic polynomials; the third critical point (simple) is free. The two marked critical points are not told apart on this curve (t is a parameter of the quotient); c1, c2 = (e1 +- sqrt(e1^2 - 4 e2))/2 are used only to draw them.
  #
  # Colors: escape of the free critical point to infinity: sand, lighter for a fast escape; any attracting cycle by its period.
  # Black: no cycle found within the iteration limit; raise it for deep zooms (Configuration, "Iteration limit").
  # RAW: a numerical illustration, not independently verified. Drawn with FractalStream (the FractalStream team).

  @config "Map"
  t : C as "t" := -0.2595597625645728 + 1.5887448368785866 i

  @config "Coloring"
  steps : Z as "Iteration limit" := 2000
  timed : Boolean as "Shade by capture time" := true
  phases : Boolean as "Dynamical sphere: shade the points of a cycle differently" := true

  @config "Marks"
  marks : Boolean as "Punctures" := true
  special : Boolean as "Special maps" := true
  others : Boolean as "Other punctures" := false
  globe : Boolean as "Parameter sphere (3D)" := true
  dsphere : Boolean as "Dynamical sphere (3D)" := false
  chosen : Z as "Card number (0: none)" := 0

  @config "Working data"
  text "Attracting cycles of the chosen map, worked out when it changes."
  cyc : Table 2 of C

  @common
  f(a4, a3, a2, a1, w) := a4 w^4 + a3 w^3 + a2 w^2 + a1 w
  phase_colors := [rgb255(42, 120, 214)]
  period_colors := [rgb255(224, 224, 224), rgb255(240, 135, 30), rgb255(50, 160, 60), ...
  rgb255(205, 50, 50), rgb255(140, 100, 190), rgb255(140, 90, 75), ...
  rgb255(225, 120, 190), rgb255(30, 185, 200), rgb255(185, 185, 40), ...
  rgb255(90, 90, 200), rgb255(20, 120, 110), rgb255(170, 60, 120)]

  # The color of an attracting cycle: k > 0 is a marked point (one color each), otherwise the period.
  cycle_color(k, per) := if k > 0 then phase_colors @ k else if per <= 12 then period_colors @ per else rgb255(150, 150, 150)
  # Darker: more turns around the cycle before the orbit came near it.
  time_shade(turns) := 1 - 0.75 clamp(log(1 + turns) / log(60), 0, 1)
  # Escape to infinity: one color, lighter for a fast escape (fractional count from the size of the last point).
  esc_color := rgb255(236, 222, 186)
  esc_shade(n, c) := 1 - 0.8 clamp(log(1 + n - clamp(log(log(2 / c) / log(1000000)) / log(4), 0, 1)) / log(40), 0, 1)

  # Follow w until it repeats (the reference point moves up at doubling times): per = the period, 0 if none was found.
  # (closest: how near the orbit came before; a return counts only if it is a thousand times nearer, so that a slow spiral is not taken for a cycle)
  define hunt:
    ref : Ĉ := w
    closest := 2.0
    per <- 0
    lap := 32
    since := 0
    repeat up to steps times:
      w <- f(a4, a3, a2, a1, w)
      since <- since + 1
      nesc <- nesc + 1
      if chordal(w, ∞) < 0.000001:
        per <- -1
      d := chordal(w, ref)
      if per < 0:
        since <- 0
      else if d < 0.0000000001 and (since = 1 or closest > 1000 d):
        per <- since
      else:
        if d < closest:
          closest <- d
        if since = lap:
          ref <- w
          closest <- 2.0
          since <- 0
          lap <- 2 lap
    until per ≠ 0

  # Which marked point w is (0: none).
  define which_marked:
    mark <- 0

  # Turns around the cycle until the orbit of w0 is within rad of the cycle point c, interpolated so that the shading has no steps.
  define count_turns:
    before := 1.0
    w : Ĉ := w0
    if t0 >= per:
      repeat t0 - per times:
        w <- f(a4, a3, a2, a1, w)
      before <- chordal(w, c)
      w <- w0
    repeat t0 times:
      w <- f(a4, a3, a2, a1, w)
    now := chordal(w, c)
    turns <- t0 // per
    if now > 0 and before > now:
      turns <- turns + clamp(log(before / rad) / log(before / now), 0, 1)

  # Color the start point w0 of the free orbit.
  define fate_color:
    w : Ĉ := w0
    per := 0
    mark := 0
    nesc := 0
    run hunt
    if per < 0:
      color <- esc_color
      if timed:
        color <- blend(esc_shade(nesc, chordal(w, ∞)), black, color)
    else if per = 0:
      color <- black
    else:
      run which_marked
      c : Ĉ := w
      gap := 1.0
      repeat per - 1 times:
        w <- f(a4, a3, a2, a1, w)
        gap <- min(gap, chordal(w, c))
      rad := 0.1 gap
      w <- w0
      t0 := 0
      until chordal(w, c) < rad up to steps times:
        w <- f(a4, a3, a2, a1, w)
        t0 <- t0 + 1
      color <- cycle_color(mark, per)
      if timed:
        turns := 0.0
        run count_turns
        color <- blend(time_shade(turns), black, color)

  @viewer "Parameter plane" over t
  setup:
    center: 0.5903052930523045 + 0.0 i
    pixel size: 0.010190569191209841
  p := t
  a4 := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  a3 := (((8.0 + 0.0 i) p^8 + (-8.0 + 0.0 i) p^6 + (-12.0 + 0.0 i) p^5 + (16.0 + 0.0 i) p^4 + (12.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (12.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  a2 := (((-4.0 + 0.0 i) p^10 + (-8.0 + 0.0 i) p^9 + (20.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^7 + (-36.0 + 0.0 i) p^6 + (30.0 + 0.0 i) p^5 + (-28.0 + 0.0 i) p^4 + (34.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^8 + (-20.0 + 0.0 i) p^7 + (41.0 + 0.0 i) p^6 + (-44.0 + 0.0 i) p^5 + (26.0 + 0.0 i) p^4 + (-8.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
  a1 := (((4.0 + 0.0 i) p^5 + (-8.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-5.0 + 0.0 i) p^3 + (4.0 + 0.0 i) p^2 + (-1.0 + 0.0 i) p))
  b0 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^3 + (2.0 + 0.0 i) p^2))
  lead := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  sc := exp(log(|lead|) / 3)
  e1 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^5 + (-2.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
  e2 := (((2.0 + 0.0 i) p^3 + (-5.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-2.0 + 0.0 i) p^2 + (1.0 + 0.0 i) p))
  rr := exp(log(e1^2 - 4 e2) / 2)
  w0 : Ĉ := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^3 + (2.0 + 0.0 i) p^2))
  run fate_color

  @viewer "Dynamical plane" over u
  setup:
    center: 0
    pixel size: 4.6/600
  p := t
  a4 := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  a3 := (((8.0 + 0.0 i) p^8 + (-8.0 + 0.0 i) p^6 + (-12.0 + 0.0 i) p^5 + (16.0 + 0.0 i) p^4 + (12.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (12.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  a2 := (((-4.0 + 0.0 i) p^10 + (-8.0 + 0.0 i) p^9 + (20.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^7 + (-36.0 + 0.0 i) p^6 + (30.0 + 0.0 i) p^5 + (-28.0 + 0.0 i) p^4 + (34.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^8 + (-20.0 + 0.0 i) p^7 + (41.0 + 0.0 i) p^6 + (-44.0 + 0.0 i) p^5 + (26.0 + 0.0 i) p^4 + (-8.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
  a1 := (((4.0 + 0.0 i) p^5 + (-8.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-5.0 + 0.0 i) p^3 + (4.0 + 0.0 i) p^2 + (-1.0 + 0.0 i) p))
  b0 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^3 + (2.0 + 0.0 i) p^2))
  lead := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  sc := exp(log(|lead|) / 3)
  e1 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^5 + (-2.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
  e2 := (((2.0 + 0.0 i) p^3 + (-5.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-2.0 + 0.0 i) p^2 + (1.0 + 0.0 i) p))
  rr := exp(log(e1^2 - 4 e2) / 2)
  w : Ĉ := (b0 + u / sc : Ĉ)
  (rows, m) := table_size(cyc)
  if m > 0:
    if re(cyc @ (3, 1)) = 0:
      m <- 0
  # The orbit is caught when it is within a thousandth of the radius of a disc. A visit to a disc after which it leaves again does not count:
  # another disc, or the same disc out of step with the period, starts the count t0 anew.
  hit := 0
  t0 := 0
  n := 0
  sure := false
  gone := false
  repeat up to steps times:
    if chordal(w, ∞) < 0.000001:
      gone <- true
    for each j in range(1, m):
      near := chordal(w, (([cyc @ (1, j) : cyc @ (2, j)] : ℙ¹) : Ĉ))
      if near < re(cyc @ (5, j)):
        if hit ≠ j or mod(n - t0, round(re(cyc @ (3, j)))) ≠ 0:
          hit <- j
          t0 <- n
        if near < 0.001 re(cyc @ (5, j)):
          sure <- true
    if not sure and not gone:
      w <- f(a4, a3, a2, a1, w)
      n <- n + 1
  until sure or gone
  if gone:
    color <- esc_color
    if timed:
      color <- blend(esc_shade(n, chordal(w, ∞)), black, color)
  else if hit = 0:
    color <- black
  else:
    per := round(re(cyc @ (3, hit)))
    mark := round(re(cyc @ (4, hit)))
    ph := mod(t0, per)
    color <- cycle_color(mark, per)
    if phases:
      color <- blend(0.6 ph / per, color, white)
    if timed:
      w0 : Ĉ := (b0 + u / sc : Ĉ)
      c : Ĉ := (([cyc @ (1, hit) : cyc @ (2, hit)] : ℙ¹) : Ĉ)
      rad := re(cyc @ (5, hit))
      turns := 0.0
      run count_turns
      color <- blend(time_shade(turns), black, color)

  @viewer "Parameter sphere" over sg on the sphere
  setup:
    center: 0.685399 + 0.0 i
    show if: globe
  p := affine(1, sg)
  if not (|p| < 10^12):
    p <- 10^12 + 0i
  a4 := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  a3 := (((8.0 + 0.0 i) p^8 + (-8.0 + 0.0 i) p^6 + (-12.0 + 0.0 i) p^5 + (16.0 + 0.0 i) p^4 + (12.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (12.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  a2 := (((-4.0 + 0.0 i) p^10 + (-8.0 + 0.0 i) p^9 + (20.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^7 + (-36.0 + 0.0 i) p^6 + (30.0 + 0.0 i) p^5 + (-28.0 + 0.0 i) p^4 + (34.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^8 + (-20.0 + 0.0 i) p^7 + (41.0 + 0.0 i) p^6 + (-44.0 + 0.0 i) p^5 + (26.0 + 0.0 i) p^4 + (-8.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
  a1 := (((4.0 + 0.0 i) p^5 + (-8.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-5.0 + 0.0 i) p^3 + (4.0 + 0.0 i) p^2 + (-1.0 + 0.0 i) p))
  b0 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^3 + (2.0 + 0.0 i) p^2))
  lead := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  sc := exp(log(|lead|) / 3)
  e1 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^5 + (-2.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
  e2 := (((2.0 + 0.0 i) p^3 + (-5.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-2.0 + 0.0 i) p^2 + (1.0 + 0.0 i) p))
  rr := exp(log(e1^2 - 4 e2) / 2)
  w0 : Ĉ := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^3 + (2.0 + 0.0 i) p^2))
  run fate_color

  @viewer "Dynamical sphere" over z on the sphere
  setup:
    center: 0
    show if: dsphere
  p := t
  a4 := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  a3 := (((8.0 + 0.0 i) p^8 + (-8.0 + 0.0 i) p^6 + (-12.0 + 0.0 i) p^5 + (16.0 + 0.0 i) p^4 + (12.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (12.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  a2 := (((-4.0 + 0.0 i) p^10 + (-8.0 + 0.0 i) p^9 + (20.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^7 + (-36.0 + 0.0 i) p^6 + (30.0 + 0.0 i) p^5 + (-28.0 + 0.0 i) p^4 + (34.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^8 + (-20.0 + 0.0 i) p^7 + (41.0 + 0.0 i) p^6 + (-44.0 + 0.0 i) p^5 + (26.0 + 0.0 i) p^4 + (-8.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
  a1 := (((4.0 + 0.0 i) p^5 + (-8.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-5.0 + 0.0 i) p^3 + (4.0 + 0.0 i) p^2 + (-1.0 + 0.0 i) p))
  b0 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^3 + (2.0 + 0.0 i) p^2))
  lead := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
  sc := exp(log(|lead|) / 3)
  e1 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^5 + (-2.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
  e2 := (((2.0 + 0.0 i) p^3 + (-5.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-2.0 + 0.0 i) p^2 + (1.0 + 0.0 i) p))
  rr := exp(log(e1^2 - 4 e2) / 2)
  w : Ĉ := z
  (rows, m) := table_size(cyc)
  if m > 0:
    if re(cyc @ (3, 1)) = 0:
      m <- 0
  # The orbit is caught when it is within a thousandth of the radius of a disc. A visit to a disc after which it leaves again does not count:
  # another disc, or the same disc out of step with the period, starts the count t0 anew.
  hit := 0
  t0 := 0
  n := 0
  sure := false
  gone := false
  repeat up to steps times:
    if chordal(w, ∞) < 0.000001:
      gone <- true
    for each j in range(1, m):
      near := chordal(w, (([cyc @ (1, j) : cyc @ (2, j)] : ℙ¹) : Ĉ))
      if near < re(cyc @ (5, j)):
        if hit ≠ j or mod(n - t0, round(re(cyc @ (3, j)))) ≠ 0:
          hit <- j
          t0 <- n
        if near < 0.001 re(cyc @ (5, j)):
          sure <- true
    if not sure and not gone:
      w <- f(a4, a3, a2, a1, w)
      n <- n + 1
  until sure or gone
  if gone:
    color <- esc_color
    if timed:
      color <- blend(esc_shade(n, chordal(w, ∞)), black, color)
  else if hit = 0:
    color <- black
  else:
    per := round(re(cyc @ (3, hit)))
    mark := round(re(cyc @ (4, hit)))
    ph := mod(t0, per)
    color <- cycle_color(mark, per)
    if phases:
      color <- blend(0.6 ph / per, color, white)
    if timed:
      w0 : Ĉ := z
      c : Ĉ := (([cyc @ (1, hit) : cyc @ (2, hit)] : ℙ¹) : Ĉ)
      rad := re(cyc @ (5, hit))
      turns := 0.0
      run count_turns
      color <- blend(time_shade(turns), black, color)

  # The attracting cycles of the chosen map: every one of them attracts a critical point, so the critical orbits find them all.
  # A row: one point of the cycle (two homogeneous coordinates), its period, its marked point, the radius of the disc that counts as caught, the parameter.
  @overlay for "Dynamical plane"
  on refresh:
    erase
    p := t
    a4 := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
    a3 := (((8.0 + 0.0 i) p^8 + (-8.0 + 0.0 i) p^6 + (-12.0 + 0.0 i) p^5 + (16.0 + 0.0 i) p^4 + (12.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (12.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
    a2 := (((-4.0 + 0.0 i) p^10 + (-8.0 + 0.0 i) p^9 + (20.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^7 + (-36.0 + 0.0 i) p^6 + (30.0 + 0.0 i) p^5 + (-28.0 + 0.0 i) p^4 + (34.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^8 + (-20.0 + 0.0 i) p^7 + (41.0 + 0.0 i) p^6 + (-44.0 + 0.0 i) p^5 + (26.0 + 0.0 i) p^4 + (-8.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
    a1 := (((4.0 + 0.0 i) p^5 + (-8.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-5.0 + 0.0 i) p^3 + (4.0 + 0.0 i) p^2 + (-1.0 + 0.0 i) p))
    b0 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^3 + (2.0 + 0.0 i) p^2))
    lead := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
    sc := exp(log(|lead|) / 3)
    e1 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^5 + (-2.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
    e2 := (((2.0 + 0.0 i) p^3 + (-5.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-2.0 + 0.0 i) p^2 + (1.0 + 0.0 i) p))
    rr := exp(log(e1^2 - 4 e2) / 2)
    (rows, m) := table_size(cyc)
    stale := true
    if m > 0:
      if |cyc @ (6, 1) - t| < 10^(-14):
        stale <- false
    if stale:
      found : List of Ĉ := []
      pers : List of Z := []
      mks : List of Z := []
      for each st in [((((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^3 + (2.0 + 0.0 i) p^2)) : Ĉ), (((e1 + rr) / 2) : Ĉ), (((e1 - rr) / 2) : Ĉ), ((1.0 + 0.0 i) : Ĉ), ((((2.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((1.0 + 0.0 i) p^2)) : Ĉ), ((0.0 + 0.0 i) : Ĉ)]:
        w : Ĉ := st
        per := 0
        mark := 0
        nesc := 0
        run hunt
        if per > 0:
          fresh := true
          pnt : Ĉ := w
          repeat per times:
            for each o in found:
              if chordal(pnt, o) < 0.00001:
                fresh <- false
            pnt <- f(a4, a3, a2, a1, pnt)
          if fresh:
            run which_marked
            found <- append(found, w)
            pers <- append(pers, per)
            mks <- append(mks, mark)
      if length(found) = 0:
        # (one row with period 0: no attracting cycle)
        reset cyc to (6, 1)
        cyc @ (6, 1) <- t
      else:
        reset cyc to (6, length(found))
        for each j in range(1, length(found)):
          (coord, side) := chart(found @ j)
          cyc @ (1, j) <- if side = 1 then coord else 1 + 0i
          cyc @ (2, j) <- if side = 1 then 1 + 0i else coord
          cyc @ (3, j) <- pers @ j
          cyc @ (4, j) <- mks @ j
          # (the disc: a tenth of the way to the nearest other point of the cycle)
          gap := 1.0
          pnt : Ĉ := f(a4, a3, a2, a1, found @ j)
          repeat (pers @ j) - 1 times:
            near := chordal(pnt, found @ j)
            if near < gap:
              gap <- near
            pnt <- f(a4, a3, a2, a1, pnt)
          cyc @ (5, j) <- 0.1 gap
          cyc @ (6, j) <- t
    if marks:
      use white for stroke
      use yellow for fill
      for each s0 in [(((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^3 + (2.0 + 0.0 i) p^2)), ((e1 + rr) / 2), ((e1 - rr) / 2), (1.0 + 0.0 i), (((2.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((1.0 + 0.0 i) p^2)), (0.0 + 0.0 i)]:
        draw filled circle at (s0 - b0) sc with radius 4 pixels

  @common
  # Marks: one for every puncture and every special map; the full cards stand beside the picture on the page.
  spot : List of C := [-1.1914878839531187 + 0.0 i, 0.5957439419765593 - 0.254425889416369 i, 0.5957439419765593 + 0.254425889416369 i, ...
  0.5 + 0.0 i, 0.0 + 0.0 i, 1.0 + 0.0 i, ...
  10^12, 0.44345185765927403 + 0.0904465374831733 i, 0.44345185765927403 - 0.0904465374831733 i, ...
  0.6712854407446192 + 0.16352925830607798 i, 0.6712854407446192 - 0.16352925830607798 i, -0.8793996458810268 + 0.328917048226042 i, ...
  -0.8793996458810268 - 0.328917048226042 i, 0.5667016171721727 + 0.37000691679313813 i, 0.5667016171721727 - 0.37000691679313813 i, ...
  1.1979607303049609 - 2.212885927222155 i, 1.1979607303049609 + 2.212885927222155 i, -2.011691756296161 + 0.0 i, ...
  0.5785244084630813 + 0.1317898217308209 i, 0.5785244084630813 - 0.1317898217308209 i, 0.4273214696849993 + 0.7234482937324762 i, ...
  0.4273214696849993 - 0.7234482937324762 i, -0.8396396214581001 + 0.0 i, 0.6393278693110258 + 0.0 i, ...
  3.248714647280959 + 0.0 i, 0.4757985524330575 + 0.24561168829344357 i, 0.4757985524330575 - 0.24561168829344357 i, ...
  0.4194349674482824 + 0.0 i, 0.6936909762904477 + 0.2845373517162538 i, 0.6936909762904477 - 0.2845373517162538 i, ...
  -0.9034084600145889 + 1.1420837787352542 i, -0.9034084600145889 - 1.1420837787352542 i, -0.5637518757112467 + 0.0 i, ...
  -0.2595597625645728 + 1.5887448368785866 i, -0.2595597625645728 - 1.5887448368785873 i, 0.43029459821258437 + 0.4137016906649127 i, ...
  0.43029459821258326 - 0.4137016906649213 i, 0.5080417412197042 + 0.11302931162426988 i, 0.5080417412196202 - 0.11302931162430675 i, ...
  0.6632683953016751 - 0.10201487033048036 i, 0.6632683953017698 + 0.10201487033054825 i, 2.642735312657787 + 1.5509456527158938 i, ...
  2.642735312657792 - 1.5509456527159082 i, -2.050619186213883 + 0.4644572151145295 i, -2.0506191862138827 - 0.4644572151145297 i, ...
  -1.2322720131490295 + 0.6141299564206654 i, -1.2322720131490295 - 0.6141299564206655 i, -0.797542196231224 - 0.2135849566910104 i, ...
  -0.7975421962312241 + 0.21358495669101088 i, -0.49819480845648456 - 0.6086428160891362 i, -0.49819480845648456 + 0.6086428160891362 i, ...
  0.3270890629181792 - 0.5496336271260384 i, 0.32708906291818507 + 0.5496336271260409 i, 0.4242904104624663 - 0.2810794882099055 i, ...
  0.42429041046247556 + 0.281079488209926 i, 0.42806555475221353 - 0.0713017045596386 i, 0.42806555475219593 + 0.07130170455966486 i, ...
  0.45297685731171183 - 0.5000398787916652 i, 0.4529768573117051 + 0.5000398787916694 i, 0.4541800512575305 + 1.5981685534594847 i, ...
  0.45418005125753197 - 1.598168553459485 i, 0.4585413718472916 + 0.9402744014461295 i, 0.4585413718472906 - 0.940274401446134 i, ...
  0.47288769858375773 + 0.11437102612757824 i, 0.4728876985836561 - 0.11437102612760125 i, 0.7034403965327014 + 0.12558313749630476 i, ...
  0.7034403965327113 - 0.12558313749630717 i, 0.7643481674422153 - 0.29211982060477654 i, 0.7643481674422165 + 0.29211982060477903 i, ...
  1.7328775636610882 - 2.3623171305020896 i, 1.7328775636610934 + 2.3623171305020896 i]
  # 1: puncture (the map degenerates there), 2: other puncture (the limit is still a map of the same degree), 3: special map
  kind : List of Z := [1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, ...
    2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, ...
    2, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, ...
    3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, ...
    3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, ...
    3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]
  card_name : List of Text := ["1: puncture t = -1.1915 + 0i", ...
    "2: puncture t = 0.59574 − 0.25443i", ...
    "3: puncture t = 0.59574 + 0.25443i", ...
    "4: puncture t = 0.5 + 0i", ...
    "5: puncture t = 0 + 0i", ...
    "6: puncture t = 1 + 0i", ...
    "7: puncture t = ∞", ...
    "8: other puncture t = 0.44345 + 0.090447i", ...
    "9: other puncture t = 0.44345 − 0.090447i", ...
    "10: other puncture t = 0.67129 + 0.16353i", ...
    "11: other puncture t = 0.67129 − 0.16353i", ...
    "12: other puncture t = -0.8794 + 0.32892i", ...
    "13: other puncture t = -0.8794 − 0.32892i", ...
    "14: other puncture t = 0.5667 + 0.37001i", ...
    "15: other puncture t = 0.5667 − 0.37001i", ...
    "16: other puncture t = 1.198 − 2.2129i", ...
    "17: other puncture t = 1.198 + 2.2129i", ...
    "18: other puncture t = -2.0117 + 0i", ...
    "19: other puncture t = 0.57852 + 0.13179i", ...
    "20: other puncture t = 0.57852 − 0.13179i", ...
    "21: other puncture t = 0.42732 + 0.72345i", ...
    "22: other puncture t = 0.42732 − 0.72345i", ...
    "23: other puncture t = -0.83964 + 0i", ...
    "24: other puncture t = 0.63933 + 0i", ...
    "25: other puncture t = 3.2487 + 0i", ...
    "26: other puncture t = 0.4758 + 0.24561i", ...
    "27: other puncture t = 0.4758 − 0.24561i", ...
    "28: other puncture t = 0.41943 + 0i", ...
    "29: other puncture t = 0.69369 + 0.28454i", ...
    "30: other puncture t = 0.69369 − 0.28454i", ...
    "31: other puncture t = -0.90341 + 1.1421i", ...
    "32: other puncture t = -0.90341 − 1.1421i", ...
    "33: special map t = -0.56375 + 0i", ...
    "34: special map t = -0.25956 + 1.5887i", ...
    "35: special map t = -0.25956 − 1.5887i", ...
    "36: special map t = 0.43029 + 0.4137i", ...
    "37: special map t = 0.43029 − 0.4137i", ...
    "38: special map t = 0.50804 + 0.11303i", ...
    "39: special map t = 0.50804 − 0.11303i", ...
    "40: special map t = 0.66327 − 0.10201i", ...
    "41: special map t = 0.66327 + 0.10201i", ...
    "42: special map t = 2.6427 + 1.5509i", ...
    "43: special map t = 2.6427 − 1.5509i", ...
    "44: special map t = -2.0506 + 0.46446i", ...
    "45: special map t = -2.0506 − 0.46446i", ...
    "46: special map t = -1.2323 + 0.61413i", ...
    "47: special map t = -1.2323 − 0.61413i", ...
    "48: special map t = -0.79754 − 0.21358i", ...
    "49: special map t = -0.79754 + 0.21358i", ...
    "50: special map t = -0.49819 − 0.60864i", ...
    "51: special map t = -0.49819 + 0.60864i", ...
    "52: special map t = 0.32709 − 0.54963i", ...
    "53: special map t = 0.32709 + 0.54963i", ...
    "54: special map t = 0.42429 − 0.28108i", ...
    "55: special map t = 0.42429 + 0.28108i", ...
    "56: special map t = 0.42807 − 0.071302i", ...
    "57: special map t = 0.42807 + 0.071302i", ...
    "58: special map t = 0.45298 − 0.50004i", ...
    "59: special map t = 0.45298 + 0.50004i", ...
    "60: special map t = 0.45418 + 1.5982i", ...
    "61: special map t = 0.45418 − 1.5982i", ...
    "62: special map t = 0.45854 + 0.94027i", ...
    "63: special map t = 0.45854 − 0.94027i", ...
    "64: special map t = 0.47289 + 0.11437i", ...
    "65: special map t = 0.47289 − 0.11437i", ...
    "66: special map t = 0.70344 + 0.12558i", ...
    "67: special map t = 0.70344 − 0.12558i", ...
    "68: special map t = 0.76435 − 0.29212i", ...
    "69: special map t = 0.76435 + 0.29212i", ...
    "70: special map t = 1.7329 − 2.3623i", ...
    "71: special map t = 1.7329 + 2.3623i"]

  shown(k) := (k = 1 and marks) or (k = 2 and others) or (k = 3 and special)

  # The nearest visible mark within 12 pixels (0: none).
  define nearest_card:
    near <- 0
    best := 12 pixel_size
    for each j in range(1, length(spot)):
      if shown(kind @ j) and |at0 - spot @ j| < best:
        best <- |at0 - spot @ j|
        near <- j
  define open_card:
    if chosen > 0 and chosen <= length(spot):
      if kind @ chosen > 1:
        t <- spot @ chosen

  @overlay for "Parameter plane"
  button "Next mark" with shortcut f
  button "Previous mark" with shortcut b
  button "No mark chosen" with shortcut x
  button "Parameter sphere (3D) on / off" with shortcut 3
  button "Punctures on / off" with shortcut m
  button "Special maps on / off" with shortcut s
  button "Other punctures on / off" with shortcut g
  button "Shading by capture time on / off" with shortcut h
  on button "Next mark":
    until shown(kind @ chosen) up to length(spot) times:
      chosen <- if chosen >= length(spot) then 1 else chosen + 1
    run open_card
  on button "Previous mark":
    until shown(kind @ chosen) up to length(spot) times:
      chosen <- if chosen <= 1 then length(spot) else chosen - 1
    run open_card
  on button "No mark chosen":
    chosen <- 0
  on button "Parameter sphere (3D) on / off":
    globe <- not globe
  on button "Punctures on / off":
    marks <- not marks
  on button "Special maps on / off":
    special <- not special
  on button "Other punctures on / off":
    others <- not others
  on button "Shading by capture time on / off":
    timed <- not timed
  on refresh:
    erase
    use white for stroke
    for each j in range(1, length(spot)):
      if shown(kind @ j):
        if kind @ j = 1:
          use red for fill
        else if kind @ j = 2:
          use rgb255(255, 150, 60) for fill
        else:
          use yellow for fill
        draw filled circle at spot @ j with radius (if kind @ j = 1 then 5 else 3) pixels
    use white for stroke
    draw circle at t with radius 7 pixels
    use black for stroke
    draw circle at t with radius 8 pixels
    if chosen > 0 and chosen <= length(spot):
      use white for stroke
      draw circle at spot @ chosen with radius 10 pixels
      # one line under the mark: its number and name
      low := spot @ chosen + (-150 - 38 i) pixel_size
      use rgb(1.0, 1.0, 0.96) for fill
      draw filled rectangle from low to low + (300 + 22 i) pixel_size
      use black for stroke
      write card_name @ chosen at low + (150 + 11 i) pixel_size

  @tool "Cards" for "Parameter plane" with shortcut c
  on click:
    at0 := click
    near := 0
    run nearest_card
    chosen <- near
    if near = 0:
      t <- click
    else:
      run open_card

  @overlay for "Parameter sphere"
  on refresh:
    erase
    use white for stroke
    for each j in range(1, length(spot)):
      if shown(kind @ j):
        if kind @ j = 1:
          use red for fill
        else if kind @ j = 2:
          use rgb255(255, 150, 60) for fill
        else:
          use yellow for fill
        at1 : Ĉ := if |spot @ j| > 10^11 then ∞ else spot @ j
        draw filled circle at at1 with radius 4 pixels
    use white for stroke
    draw circle at t with radius 7 pixels

  @tool "Choose the map" for "Parameter sphere" with shortcut c
  on click:
    if click ≠ ∞:
      t <- affine(1, click)

  @tool "Orbit" for "Dynamical plane" with shortcut o
  on click:
    erase
    p := t
    a4 := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
    a3 := (((8.0 + 0.0 i) p^8 + (-8.0 + 0.0 i) p^6 + (-12.0 + 0.0 i) p^5 + (16.0 + 0.0 i) p^4 + (12.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (12.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
    a2 := (((-4.0 + 0.0 i) p^10 + (-8.0 + 0.0 i) p^9 + (20.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^7 + (-36.0 + 0.0 i) p^6 + (30.0 + 0.0 i) p^5 + (-28.0 + 0.0 i) p^4 + (34.0 + 0.0 i) p^3 + (-24.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^8 + (-20.0 + 0.0 i) p^7 + (41.0 + 0.0 i) p^6 + (-44.0 + 0.0 i) p^5 + (26.0 + 0.0 i) p^4 + (-8.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
    a1 := (((4.0 + 0.0 i) p^5 + (-8.0 + 0.0 i) p^2 + (8.0 + 0.0 i) p + (-2.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-5.0 + 0.0 i) p^3 + (4.0 + 0.0 i) p^2 + (-1.0 + 0.0 i) p))
    b0 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^3 + (2.0 + 0.0 i) p^2))
    lead := (((-4.0 + 0.0 i) p^8 + (8.0 + 0.0 i) p^6 + (-4.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^4 + (4.0 + 0.0 i) p^3 + (-1.0 + 0.0 i) p^2) / ((4.0 + 0.0 i) p^6 + (-20.0 + 0.0 i) p^5 + (41.0 + 0.0 i) p^4 + (-44.0 + 0.0 i) p^3 + (26.0 + 0.0 i) p^2 + (-8.0 + 0.0 i) p + (1.0 + 0.0 i)))
    sc := exp(log(|lead|) / 3)
    e1 := (((2.0 + 0.0 i) p^5 + (-4.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^5 + (-2.0 + 0.0 i) p^3 + (1.0 + 0.0 i) p^2))
    e2 := (((2.0 + 0.0 i) p^3 + (-5.0 + 0.0 i) p^2 + (4.0 + 0.0 i) p + (-1.0 + 0.0 i)) / ((2.0 + 0.0 i) p^4 + (-2.0 + 0.0 i) p^2 + (1.0 + 0.0 i) p))
    rr := exp(log(e1^2 - 4 e2) / 2)
    use yellow for stroke
    use yellow for fill
    pnt : C := b0 + click / sc
    draw filled circle at click with radius 4 pixels
    repeat 60 times:
      if |pnt| < 1000000:
        q0 := (pnt - b0) sc
        pnt <- f(a4, a3, a2, a1, pnt)
        if |pnt| < 1000000:
          draw line from q0 to (pnt - b0) sc
          draw filled circle at (pnt - b0) sc with radius 2 pixels
  on deactivated:
    erase
metadata:
  title: "Quartic polynomials (later points not mirror images): one simple critical point mapped after 3 steps onto a fixed point, one mapped after 3 steps onto the same cycle"
  description: |
    Quartic polynomials (later points not mirror images): one simple critical point mapped
    after 3 steps onto a fixed point, one mapped after 3 steps onto the same cycle. The two
    marked critical points are not told apart on this curve (t is a parameter of the
    quotient); c1, c2 = (e1 +- sqrt(e1^2 - 4 e2))/2 are used only to draw them. Parameter
    plane, dynamical plane, parameter sphere; cards for 7 punctures, 25 other limit points and
    39 special maps. Black: no cycle found within the iteration limit; raise it for deep zooms
    (Configuration, Iteration limit). RAW.
web-properties:
  viewers:
    "Parameter plane":
      place: [0.0094, 0.0725, 0.55, 0.9125]
      shape: 1
    "Dynamical plane":
      place: [0.5688, 0.0725, 0.266, 0.4475]
      shape: 1
    "Parameter sphere":
      place: [0.5688, 0.535, 0.266, 0.4475]
      shape: 1

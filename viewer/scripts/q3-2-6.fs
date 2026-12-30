format: 1
script: |
  # Quartic polynomials: a critical point of local degree 3 of period 3.
  # Portrait (3)/2#6 of the census of quartic polynomials; the other critical point (simple) is free.
  # Vertices c = 0, x1 = 1, x2 = t; free critical point (3*t**5 - 3*t**4 + 3)/(4*t**4 - 4*t**3 + 4).
  # f_t(z) = -(-t + z)*(t**4*z**3 - t**3*z**3 + t**3 + t**2*z - t**2 + t*z**2 - t*z + z**3 - z**2)/(t**3*(t - 1))
  #
  # Colors: escape of the free critical point to infinity: sand, lighter for a fast escape; the marked cycles (by phase);
  # any other attracting cycle by its period.
  # Black: no cycle found within the iteration limit; raise it for deep zooms (Configuration, "Iteration limit").
  # RAW: a numerical illustration, not independently verified. Drawn with FractalStream (the FractalStream team).

  @config "Map"
  t : C as "t" := 1.5190476822031205 + 0.5308920320611495 i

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
  f(a4, a3, w) := a4 w^4 + a3 w^3 + (1)
  phase_colors := [rgb255(42, 120, 214), rgb255(235, 104, 52), rgb255(27, 175, 122)]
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
      w <- f(a4, a3, w)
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
    if per > 0:
      if chordal(w, 0) < 0.00001:
        mark <- 1
      else if chordal(w, (1)) < 0.00001:
        mark <- 2
      else if chordal(w, (p)) < 0.00001:
        mark <- 3

  # Turns around the cycle until the orbit of w0 is within rad of the cycle point c, interpolated so that the shading has no steps.
  define count_turns:
    before := 1.0
    w : Ĉ := w0
    if t0 >= per:
      repeat t0 - per times:
        w <- f(a4, a3, w)
      before <- chordal(w, c)
      w <- w0
    repeat t0 times:
      w <- f(a4, a3, w)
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
        w <- f(a4, a3, w)
        gap <- min(gap, chordal(w, c))
      rad := 0.1 gap
      w <- w0
      t0 := 0
      until chordal(w, c) < rad up to steps times:
        w <- f(a4, a3, w)
        t0 <- t0 + 1
      # (for a marked cycle, the color is the phase: where the orbit is in the cycle)
      if mark > 0 and mark <= 3:
        mark <- 0 + mod(mod(mark - 2 - nesc, 3) + 3, 3) + 1
      color <- cycle_color(mark, per)
      if timed:
        turns := 0.0
        run count_turns
        color <- blend(time_shade(turns), black, color)

  @viewer "Parameter plane" over t
  setup:
    center: 0.08020050125313272 + 0.0 i
    pixel size: 0.006802005012531327
  p := t
  a4 := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
  a3 := ((p^5 - p^4 + 1)/(p^3 (p - 1)))
  b0 := (-(p^5 - p^4 + 1)/(4 (-p^4 + p^3 - 1)))
  lead := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
  sc := exp(log(|lead|) / 3)
  w0 : Ĉ := (3 (p^5 - p^4 + 1)/(4 (p^4 - p^3 + 1)))
  run fate_color

  @viewer "Dynamical plane" over u
  setup:
    center: 0
    pixel size: 4.6/600
  p := t
  a4 := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
  a3 := ((p^5 - p^4 + 1)/(p^3 (p - 1)))
  b0 := (-(p^5 - p^4 + 1)/(4 (-p^4 + p^3 - 1)))
  lead := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
  sc := exp(log(|lead|) / 3)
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
      w <- f(a4, a3, w)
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
    if mark > 0 and mark <= 3:
      mark <- 0 + mod(mod(mark - 2 - t0, 3) + 3, 3) + 1
      ph <- 0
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
    center: -0.741875 + 0.0 i
    show if: globe
  p := affine(1, sg)
  if not (|p| < 10^12):
    p <- 10^12 + 0i
  a4 := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
  a3 := ((p^5 - p^4 + 1)/(p^3 (p - 1)))
  b0 := (-(p^5 - p^4 + 1)/(4 (-p^4 + p^3 - 1)))
  lead := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
  sc := exp(log(|lead|) / 3)
  w0 : Ĉ := (3 (p^5 - p^4 + 1)/(4 (p^4 - p^3 + 1)))
  run fate_color

  @viewer "Dynamical sphere" over z on the sphere
  setup:
    center: 0
    show if: dsphere
  p := t
  a4 := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
  a3 := ((p^5 - p^4 + 1)/(p^3 (p - 1)))
  b0 := (-(p^5 - p^4 + 1)/(4 (-p^4 + p^3 - 1)))
  lead := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
  sc := exp(log(|lead|) / 3)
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
      w <- f(a4, a3, w)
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
    if mark > 0 and mark <= 3:
      mark <- 0 + mod(mod(mark - 2 - t0, 3) + 3, 3) + 1
      ph <- 0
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
    a4 := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
    a3 := ((p^5 - p^4 + 1)/(p^3 (p - 1)))
    b0 := (-(p^5 - p^4 + 1)/(4 (-p^4 + p^3 - 1)))
    lead := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
    sc := exp(log(|lead|) / 3)
    (rows, m) := table_size(cyc)
    stale := true
    if m > 0:
      if |cyc @ (6, 1) - t| < 10^(-14):
        stale <- false
    if stale:
      found : List of Ĉ := []
      pers : List of Z := []
      mks : List of Z := []
      for each st in [((3 (p^5 - p^4 + 1)/(4 (p^4 - p^3 + 1))) : Ĉ), (0 : Ĉ), ((1) : Ĉ), ((p) : Ĉ)]:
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
            pnt <- f(a4, a3, pnt)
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
          pnt : Ĉ := f(a4, a3, found @ j)
          repeat (pers @ j) - 1 times:
            near := chordal(pnt, found @ j)
            if near < gap:
              gap <- near
            pnt <- f(a4, a3, pnt)
          cyc @ (5, j) <- 0.1 gap
          cyc @ (6, j) <- t
    if marks:
      use white for stroke
      use yellow for fill
      for each s0 in [(3 (p^5 - p^4 + 1)/(4 (p^4 - p^3 + 1))), 0, (1), (p)]:
        draw filled circle at (s0 - b0) sc with radius 4 pixels

  @common
  # Marks: one for every puncture and every special map; the full cards stand beside the picture on the page.
  spot : List of C := [-0.518912794385 - 0.666609844932 i, -0.518912794385 + 0.666609844932 i, 1.018912794385 - 0.602565419999 i, ...
  1.018912794385 + 0.602565419999 i, 1.0 + 0.0 i, 0.0 + 0.0 i, ...
  10^12, -0.856674883855 + 0.0 i, -0.150051490709 - 0.897460326373 i, ...
  -0.150051490709 + 0.897460326373 i, 1.078388932637 - 0.496939665147 i, 1.078388932637 + 0.496939665147 i, ...
  1.517591551226 + 0.0 i, -0.33361562223 - 0.397531896069 i, -0.33361562223 + 0.397531896069 i, ...
  0.741486513284 - 0.515483456256 i, 0.741486513284 + 0.515483456256 i, 0.770216696578 + 0.0 i, ...
  -0.959955445423 - 0.987713987498 i, -0.959955445423 + 0.987713987498 i, 1.074847097134 - 0.947548784051 i, ...
  1.074847097134 + 0.947548784051 i, -1.2128782091090051 - 1.7351019998987003 i, -1.2128782091090051 + 1.7351019998987003 i, ...
  -0.739362159892735 - 0.7030356504590193 i, -0.739362159892735 + 0.7030356504590193 i, -0.4966483080775824 + 0.21270291732552085 i, ...
  -0.4966483080775824 - 0.2127029173255209 i, -0.4028900568229626 - 0.7218752745011816 i, -0.4028900568229626 + 0.7218752745011816 i, ...
  -0.12294094983625528 - 0.5328702957702532 i, -0.12294094983625528 + 0.5328702957702532 i, 0.48797372837896785 - 0.7374541335887485 i, ...
  0.48797372837896785 + 0.7374541335887485 i, 0.9293128199934687 - 0.2749180248286526 i, 0.9293128199934687 + 0.2749180248286526 i, ...
  1.5190476822031205 + 0.5308920320611495 i, 1.5190476822031203 - 0.5308920320611497 i, -1.5759969741415583 - 1.042069478450849 i, ...
  -1.5759969741415576 + 1.042069478450849 i, -1.2161186952717085 - 1.7817423523838232 i, -1.2161186952717085 + 1.7817423523838232 i, ...
  -1.1191736113978936 - 0.3148508340159087 i, -1.1191736113978938 + 0.3148508340159088 i, -0.7321138606503449 - 0.6960008237979587 i, ...
  -0.7321138606503448 + 0.6960008237979587 i, -0.6639537007364872 + 0.8643618926370633 i, -0.6639537007364872 - 0.8643618926370634 i, ...
  -0.5449976902251331 + 0.25081392909048417 i, -0.5449976902251331 - 0.2508139290904842 i, -0.4632429090874886 - 0.39839709883460594 i, ...
  -0.4632429090874886 + 0.39839709883460594 i, -0.42438410373478225 - 0.7604397523643931 i, -0.42438410373478225 + 0.7604397523643931 i, ...
  -0.40032526164813165 + 0.33812507146299675 i, -0.40032526164813165 - 0.3381250714629968 i, -0.31376469648639405 - 1.2414459249885699 i, ...
  -0.31376469648639416 + 1.2414459249885699 i, -0.25214311793003036 + 0.42040661836784016 i, -0.2521431179300303 - 0.4204066183678402 i, ...
  -0.18703669898371325 - 0.40977219693953104 i, -0.18703669898371322 + 0.40977219693953104 i]
  # 1: puncture (the map degenerates there), 2: other puncture (the limit is still a map of the same degree), 3: special map
  kind : List of Z := [1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, ...
    2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 3, ...
    3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, ...
    3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, ...
    3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, ...
    3, 3]
  card_name : List of Text := ["1: puncture t = -0.51891 − 0.66661i", ...
    "2: puncture t = -0.51891 + 0.66661i", ...
    "3: puncture t = 1.0189 − 0.60257i", ...
    "4: puncture t = 1.0189 + 0.60257i", ...
    "5: puncture t = 1 + 0i", ...
    "6: puncture t = 0 + 0i", ...
    "7: puncture t = ∞", ...
    "8: other puncture t = -0.85667 + 0i", ...
    "9: other puncture t = -0.15005 − 0.89746i", ...
    "10: other puncture t = -0.15005 + 0.89746i", ...
    "11: other puncture t = 1.0784 − 0.49694i", ...
    "12: other puncture t = 1.0784 + 0.49694i", ...
    "13: other puncture t = 1.5176 + 0i", ...
    "14: other puncture t = -0.33362 − 0.39753i", ...
    "15: other puncture t = -0.33362 + 0.39753i", ...
    "16: other puncture t = 0.74149 − 0.51548i", ...
    "17: other puncture t = 0.74149 + 0.51548i", ...
    "18: other puncture t = 0.77022 + 0i", ...
    "19: other puncture t = -0.95996 − 0.98771i", ...
    "20: other puncture t = -0.95996 + 0.98771i", ...
    "21: other puncture t = 1.0748 − 0.94755i", ...
    "22: other puncture t = 1.0748 + 0.94755i", ...
    "23: special map t = -1.2129 − 1.7351i", ...
    "24: special map t = -1.2129 + 1.7351i", ...
    "25: special map t = -0.73936 − 0.70304i", ...
    "26: special map t = -0.73936 + 0.70304i", ...
    "27: special map t = -0.49665 + 0.2127i", ...
    "28: special map t = -0.49665 − 0.2127i", ...
    "29: special map t = -0.40289 − 0.72188i", ...
    "30: special map t = -0.40289 + 0.72188i", ...
    "31: special map t = -0.12294 − 0.53287i", ...
    "32: special map t = -0.12294 + 0.53287i", ...
    "33: special map t = 0.48797 − 0.73745i", ...
    "34: special map t = 0.48797 + 0.73745i", ...
    "35: special map t = 0.92931 − 0.27492i", ...
    "36: special map t = 0.92931 + 0.27492i", ...
    "37: special map t = 1.519 + 0.53089i", ...
    "38: special map t = 1.519 − 0.53089i", ...
    "39: special map t = -1.576 − 1.0421i", ...
    "40: special map t = -1.576 + 1.0421i", ...
    "41: special map t = -1.2161 − 1.7817i", ...
    "42: special map t = -1.2161 + 1.7817i", ...
    "43: special map t = -1.1192 − 0.31485i", ...
    "44: special map t = -1.1192 + 0.31485i", ...
    "45: special map t = -0.73211 − 0.696i", ...
    "46: special map t = -0.73211 + 0.696i", ...
    "47: special map t = -0.66395 + 0.86436i", ...
    "48: special map t = -0.66395 − 0.86436i", ...
    "49: special map t = -0.545 + 0.25081i", ...
    "50: special map t = -0.545 − 0.25081i", ...
    "51: special map t = -0.46324 − 0.3984i", ...
    "52: special map t = -0.46324 + 0.3984i", ...
    "53: special map t = -0.42438 − 0.76044i", ...
    "54: special map t = -0.42438 + 0.76044i", ...
    "55: special map t = -0.40033 + 0.33813i", ...
    "56: special map t = -0.40033 − 0.33813i", ...
    "57: special map t = -0.31376 − 1.2414i", ...
    "58: special map t = -0.31376 + 1.2414i", ...
    "59: special map t = -0.25214 + 0.42041i", ...
    "60: special map t = -0.25214 − 0.42041i", ...
    "61: special map t = -0.18704 − 0.40977i", ...
    "62: special map t = -0.18704 + 0.40977i"]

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
    a4 := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
    a3 := ((p^5 - p^4 + 1)/(p^3 (p - 1)))
    b0 := (-(p^5 - p^4 + 1)/(4 (-p^4 + p^3 - 1)))
    lead := ((-p^4 + p^3 - 1)/(p^3 (p - 1)))
    sc := exp(log(|lead|) / 3)
    use yellow for stroke
    use yellow for fill
    pnt : C := b0 + click / sc
    draw filled circle at click with radius 4 pixels
    repeat 60 times:
      if |pnt| < 1000000:
        q0 := (pnt - b0) sc
        pnt <- f(a4, a3, pnt)
        if |pnt| < 1000000:
          draw line from q0 to (pnt - b0) sc
          draw filled circle at (pnt - b0) sc with radius 2 pixels
  on deactivated:
    erase
metadata:
  title: "Quartic polynomials: a critical point of local degree 3 of period 3"
  description: |
    Quartic polynomials: a critical point of local degree 3 of period 3. Parameter plane,
    dynamical sphere, parameter sphere; cards for 7 punctures, 15 other limit points and 40
    special maps. Black: no cycle found within the iteration limit; raise it for deep zooms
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

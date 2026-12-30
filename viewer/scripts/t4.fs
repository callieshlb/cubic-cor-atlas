format: 1
script: |
  # T4: a curve of degree 4 rational maps with a hidden second map.
  #
  #   f_k = A o B,  A(z) = z^2,  B(w) = beta_k(w + 1/w),
  #   (beta_k(X) - p) / (beta_k(X) - q) = k (X + 2) / (X - 6),  p = -1 + sqrt 2,  q = -1 - sqrt 2.
  #
  # The point q^2 is always fixed, with multiplier 4 p / k. Two critical orbits are free,
  # tied to each other by a second map that commutes with f; the parameter plane follows
  # the one of beta_k(∞)^2. Blue: attracted to q^2; otherwise one color for each period.
  # RAW: a numerical illustration. Drawn with FractalStream (the FractalStream team).

  @config "Map"
  k : C as "k" := -1.05 + 0.12 i

  @config "Dynamical sphere"
  other : Z as "Map shown (1: f, 2: its partner g, 3: U)" := 1

  @config "Coloring"
  steps : Z as "Iteration limit" := 2000
  timed : Boolean as "Shade by capture time" := true
  phases : Boolean as "Dynamical sphere: shade the points of a cycle differently" := true

  @config "Marks"
  marks : Boolean as "Punctures" := true
  special : Boolean as "Special maps" := true
  globe : Boolean as "Parameter sphere (3D)" := true
  chosen : Z as "Card number (0: none)" := 0

  @config "Working data"
  text "Attracting cycles of the chosen map, worked out when it changes."
  cyc : Table 2 of C

  @common
  pp : R := 0.41421356237309505
  qq : R := -2.414213562373095
  f(p, w) := ((pp (w^2 - 6 w + 1) - qq p (w + 1)^2) / ((w^2 - 6 w + 1) - p (w + 1)^2))^2
  # The other maps, for the dynamical sphere only: B (f = B^2), g(z) = B(z^2) and U = ((1 - B)/(1 + B))^2, which commutes with f.
  g(p, w) := (pp (w^4 - 6 w^2 + 1) - qq p (w^2 + 1)^2) / ((w^4 - 6 w^2 + 1) - p (w^2 + 1)^2)
  u(p, w) := (((1 - pp) (w^2 - 6 w + 1) - (1 - qq) p (w + 1)^2) / ((1 + pp) (w^2 - 6 w + 1) - (1 + qq) p (w + 1)^2))^2
  phase_colors := [rgb255(42, 120, 214)]
  period_colors := [rgb255(224, 224, 224), rgb255(240, 135, 30), rgb255(50, 160, 60), ...
  rgb255(205, 50, 50), rgb255(140, 100, 190), rgb255(140, 90, 75), ...
  rgb255(225, 120, 190), rgb255(30, 185, 200), rgb255(185, 185, 40), ...
  rgb255(90, 90, 200), rgb255(20, 120, 110), rgb255(170, 60, 120)]

  # The color of an attracting cycle: k > 0 is a marked point (one color each), otherwise the period.
  cycle_color(k, per) := if k > 0 then phase_colors @ k else if per <= 12 then period_colors @ per else rgb255(150, 150, 150)
  # Darker: more turns around the cycle before the orbit came near it.
  time_shade(turns) := 1 - 0.75 clamp(log(1 + turns) / log(60), 0, 1)

  # Follow w until it repeats (the reference point moves up at doubling times): per = the period, 0 if none was found.
  # (closest: how near the orbit came before; a return counts only if it is a thousand times nearer, so that a slow spiral is not taken for a cycle)
  define hunt_dyn:
    ref : Ĉ := w
    closest := 2.0
    per <- 0
    lap := 32
    since := 0
    repeat up to steps times:
      if other = 2:
        w <- g(p, w)
      else if other = 3:
        w <- u(p, w)
      else:
        w <- f(p, w)
      since <- since + 1
      d := chordal(w, ref)
      if d < 0.0000000001 and (since = 1 or closest > 1000 d):
        per <- since
      else:
        if d < closest:
          closest <- d
        if since = lap:
          ref <- w
          closest <- 2.0
          since <- 0
          lap <- 2 lap
    until per > 0

  define hunt:
    ref : Ĉ := w
    closest := 2.0
    per <- 0
    lap := 32
    since := 0
    repeat up to steps times:
      w <- f(p, w)
      since <- since + 1
      d := chordal(w, ref)
      if d < 0.0000000001 and (since = 1 or closest > 1000 d):
        per <- since
      else:
        if d < closest:
          closest <- d
        if since = lap:
          ref <- w
          closest <- 2.0
          since <- 0
          lap <- 2 lap
    until per > 0

  # Which marked point w is (0: none).
  define which_marked_dyn:
    mark <- 0
    if per > 0:
      if chordal(w, (if other = 2 then qq else qq^2)) < 0.00001:
        mark <- 1

  define which_marked:
    mark <- 0
    if per > 0:
      if chordal(w, qq^2) < 0.00001:
        mark <- 1

  # Turns around the cycle until the orbit of w0 is within rad of the cycle point c, interpolated so that the shading has no steps.
  define count_turns_dyn:
    before := 1.0
    w : Ĉ := w0
    if t0 >= per:
      repeat t0 - per times:
        if other = 2:
          w <- g(p, w)
        else if other = 3:
          w <- u(p, w)
        else:
          w <- f(p, w)
      before <- chordal(w, c)
      w <- w0
    repeat t0 times:
      if other = 2:
        w <- g(p, w)
      else if other = 3:
        w <- u(p, w)
      else:
        w <- f(p, w)
    now := chordal(w, c)
    turns <- t0 // per
    if now > 0 and before > now:
      turns <- turns + clamp(log(before / rad) / log(before / now), 0, 1)

  define count_turns:
    before := 1.0
    w : Ĉ := w0
    if t0 >= per:
      repeat t0 - per times:
        w <- f(p, w)
      before <- chordal(w, c)
      w <- w0
    repeat t0 times:
      w <- f(p, w)
    now := chordal(w, c)
    turns <- t0 // per
    if now > 0 and before > now:
      turns <- turns + clamp(log(before / rad) / log(before / now), 0, 1)

  # Color the start point w0 of the free orbit.
  define fate_color:
    w : Ĉ := w0
    per := 0
    mark := 0
    run hunt
    if per = 0:
      color <- black
    else:
      run which_marked
      c : Ĉ := w
      gap := 1.0
      repeat per - 1 times:
        w <- f(p, w)
        gap <- min(gap, chordal(w, c))
      rad := 0.1 gap
      w <- w0
      t0 := 0
      until chordal(w, c) < rad up to steps times:
        w <- f(p, w)
        t0 <- t0 + 1
      color <- cycle_color(mark, per)
      if timed:
        turns := 0.0
        run count_turns
        color <- blend(time_shade(turns), black, color)

  @viewer "Parameter plane" over k
  setup:
    center: 0.0 + 0.0 i
    pixel size: 1/130
  p := k
  w0 : Ĉ := (([pp - qq p : 1 - p] : Ĉ))^2
  run fate_color

  @viewer "Dynamical sphere" over z on the sphere
  setup:
    center: 0
  p := k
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
  repeat up to steps times:
    for each j in range(1, m):
      near := chordal(w, (([cyc @ (1, j) : cyc @ (2, j)] : ℙ¹) : Ĉ))
      if near < re(cyc @ (5, j)):
        if hit ≠ j or mod(n - t0, round(re(cyc @ (3, j)))) ≠ 0:
          hit <- j
          t0 <- n
        if near < 0.001 re(cyc @ (5, j)):
          sure <- true
    if not sure and m > 0:
      if other = 2:
        w <- g(p, w)
      else if other = 3:
        w <- u(p, w)
      else:
        w <- f(p, w)
      n <- n + 1
  until sure or m = 0
  if m = 0:
    # No attracting cycle: the Julia set is the whole sphere. Shade by the time to come near a critical point.
    v0 : Ĉ := f(p, 0)
    if other = 2:
      v0 <- g(p, 0)
    else if other = 3:
      v0 <- u(p, 0)
    v1 : Ĉ := f(p, 1)
    if other = 2:
      v1 <- g(p, 1)
    else if other = 3:
      v1 <- u(p, 1)
    w <- z
    n0 := 0
    until chordal(w, v0) < 0.12 or chordal(w, v1) < 0.12 up to 30 times:
      if other = 2:
        w <- g(p, w)
      else if other = 3:
        w <- u(p, w)
      else:
        w <- f(p, w)
      n0 <- n0 + 1
    color <- blend(exp(-n0 / 8), rgb255(25, 30, 60), rgb255(200, 215, 240))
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
      run count_turns_dyn
      color <- blend(time_shade(turns), black, color)

  @viewer "Parameter sphere" over s on the sphere
  setup:
    center: 0.0 + 0.0 i
    show if: globe
  p := affine(1, s)
  if not (|p| < 10^12):
    p <- 10^12 + 0i
  w0 : Ĉ := (([pp - qq p : 1 - p] : Ĉ))^2
  run fate_color

  # The attracting cycles of the chosen map: every one of them attracts a critical point, so the critical orbits find them all.
  # A row: one point of the cycle (two homogeneous coordinates), its period, its marked point, the radius of the disc that counts as caught, the parameter.
  @overlay for "Dynamical sphere"
  on refresh:
    erase
    p := k
    (rows, m) := table_size(cyc)
    stale := true
    if m > 0:
      if |cyc @ (6, 1) - k| < 10^(-14) and re(cyc @ (7, 1)) = other:
        stale <- false
    if stale:
      found : List of Ĉ := []
      pers : List of Z := []
      mks : List of Z := []
      for each st in [(1 : Ĉ), (-1 : Ĉ), (0 : Ĉ), (∞ : Ĉ)]:
        w : Ĉ := st
        per := 0
        mark := 0
        run hunt_dyn
        if per > 0:
          fresh := true
          pnt : Ĉ := w
          repeat per times:
            for each o in found:
              if chordal(pnt, o) < 0.00001:
                fresh <- false
            if other = 2:
              pnt <- g(p, pnt)
            else if other = 3:
              pnt <- u(p, pnt)
            else:
              pnt <- f(p, pnt)
          if fresh:
            run which_marked_dyn
            found <- append(found, w)
            pers <- append(pers, per)
            mks <- append(mks, mark)
      if length(found) = 0:
        # (one row with period 0: no attracting cycle)
        reset cyc to (7, 1)
        cyc @ (6, 1) <- k
        cyc @ (7, 1) <- other
      else:
        reset cyc to (7, length(found))
        for each j in range(1, length(found)):
          (coord, side) := chart(found @ j)
          cyc @ (1, j) <- if side = 1 then coord else 1 + 0i
          cyc @ (2, j) <- if side = 1 then 1 + 0i else coord
          cyc @ (3, j) <- pers @ j
          cyc @ (4, j) <- mks @ j
          # (the disc: a tenth of the way to the nearest other point of the cycle)
          gap := 1.0
          pnt : Ĉ := f(p, found @ j)
          if other = 2:
            pnt <- g(p, found @ j)
          else if other = 3:
            pnt <- u(p, found @ j)
          repeat (pers @ j) - 1 times:
            near := chordal(pnt, found @ j)
            if near < gap:
              gap <- near
            if other = 2:
              pnt <- g(p, pnt)
            else if other = 3:
              pnt <- u(p, pnt)
            else:
              pnt <- f(p, pnt)
          cyc @ (5, j) <- 0.1 gap
          cyc @ (6, j) <- k
          cyc @ (7, j) <- other
    if marks:
      v0 : Ĉ := f(p, 0)
      if other = 2:
        v0 <- g(p, 0)
      else if other = 3:
        v0 <- u(p, 0)
      v1 : Ĉ := f(p, 1)
      if other = 2:
        v1 <- g(p, 1)
      else if other = 3:
        v1 <- u(p, 1)
      use white for stroke
      use yellow for fill
      for each s0 in [v0, v1]:
        draw filled circle at s0 with radius 4 pixels

  @common
  # Marks: one for every puncture and every special map; the full cards stand beside the picture on the page.
  spot : List of C := [0.0 + 0.0 i, 10^12, 0.41421356237309515 + 0.0 i, ...
  -0.41421356237309515 + 0.0 i, 0.0 + 0.41421356237309515 i, 0.0 - 0.41421356237309515 i]
  # 1: puncture (the map degenerates there), 2: other puncture (the limit is still a map of the same degree), 3: special map
  kind : List of Z := [1, 1, 3, 3, 3, 3]
  card_name : List of Text := ["1: puncture k = 0", ...
    "2: puncture k = ∞", ...
    "3: k = p: postcritically finite", ...
    "4: k = −p: postcritically finite", ...
    "5: k = ip: postcritically finite", ...
    "6: k = −ip: postcritically finite"]

  shown(k) := (k = 1 and marks) or (k = 3 and special)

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
        k <- spot @ chosen

  @overlay for "Parameter plane"
  button "Next mark" with shortcut f
  button "Previous mark" with shortcut b
  button "No mark chosen" with shortcut x
  button "Parameter sphere (3D) on / off" with shortcut 3
  button "Punctures on / off" with shortcut m
  button "Special maps on / off" with shortcut s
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
    draw circle at k with radius 7 pixels
    use black for stroke
    draw circle at k with radius 8 pixels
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
      k <- click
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
    draw circle at k with radius 7 pixels

  @tool "Choose the map" for "Parameter sphere" with shortcut c
  on click:
    if click ≠ ∞:
      k <- affine(1, click)

  @tool "Orbit" for "Dynamical sphere" with shortcut o
  on click:
    erase
    p := k
    use yellow for stroke
    use yellow for fill
    pnt : Ĉ := click
    draw filled circle at pnt with radius 4 pixels
    repeat 60 times:
      if other = 2:
        pnt <- g(p, pnt)
      else if other = 3:
        pnt <- u(p, pnt)
      else:
        pnt <- f(p, pnt)
      draw line from previous pnt to pnt
      draw filled circle at pnt with radius 2 pixels
  on deactivated:
    erase
metadata:
  title: "T4: a degree 4 curve with a hidden second map"
  description: |
    A curve of degree 4 rational maps: parameter plane, parameter sphere, dynamical sphere,
    and cards for the punctures and the marked maps of our page.
web-properties:
  viewers:
    "Parameter plane":
      place: [0.0094, 0.0725, 0.55, 0.9125]
      shape: 1
    "Dynamical sphere":
      place: [0.5688, 0.0725, 0.266, 0.4475]
      shape: 1
    "Parameter sphere":
      place: [0.5688, 0.535, 0.266, 0.4475]
      shape: 1

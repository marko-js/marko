# Render
```html
<main />
```

# Update `{"show":1,"html":"<b>a</b>"}`
```html
<main>
  <div>
    <b>
      a
    </b>
  </div>
  <div
    class="x"
  >
    <b>
      a
    </b>
  </div>
</main>
```
## Change
```
INSERT: main > div:nth-of-type(1), .x
```

# Update `{"show":2,"html":"<i>b</i> c"}`
```html
<main>
  <div>
    <i>
      b
    </i>
     c
  </div>
  <div
    class="x"
  >
    <i>
      b
    </i>
     c
  </div>
  <div>
    <i>
      b
    </i>
     c
  </div>
  <div
    class="y"
  >
    <i>
      b
    </i>
     c
  </div>
  <i>
    b
  </i>
   c
</main>
```
## Change
```
REMOVE: main > div:nth-of-type(1) > b
INSERT: main > div:nth-of-type(1) > i, main > div:nth-of-type(1)::text(" c")
REMOVE: .x > b
INSERT: .x > i, .x::text(" c")
INSERT: main > div:nth-of-type(3), .y, main > i, main::text(" c")
```

# Update `{"show":2,"html":"<u>d</u>"}`
```html
<main>
  <div>
    <u>
      d
    </u>
  </div>
  <div
    class="x"
  >
    <u>
      d
    </u>
  </div>
  <div>
    <u>
      d
    </u>
  </div>
  <div
    class="y"
  >
    <u>
      d
    </u>
  </div>
  <u>
    d
  </u>
</main>
```
## Change
```
REMOVE: main > i
REMOVE: main::text(" c")
REMOVE: main > div:nth-of-type(1) > i
REMOVE: main > div:nth-of-type(1)::text(" c")
INSERT: main > div:nth-of-type(1) > u
REMOVE: .x > i
REMOVE: .x::text(" c")
INSERT: .x > u
REMOVE: main > div:nth-of-type(3) > i
REMOVE: main > div:nth-of-type(3)::text(" c")
INSERT: main > div:nth-of-type(3) > u
REMOVE: .y > i
REMOVE: .y::text(" c")
INSERT: .y > u
INSERT: main > u
```

# Update
```html
<main />
```
## Change
```
REMOVE: main > :is(div, div, div, div, u)
```

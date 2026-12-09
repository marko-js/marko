# Render `{"show":false,"label":"a"}`
```html
<em>
  const1
</em>
<button
  class="inc"
>
  +
</button>
<i>
  dyn
</i>
<em>
  u1
</em>
<button
  class="inc"
>
  +
</button>
<button
  id="t"
>
  toggle
</button>
```
## Console
```
LOG "inner effect" "const"
LOG "inner effect" "u"
```

# Update `{"show":true,"label":"b"}`
```html
<em>
  const1
</em>
<button
  class="inc"
>
  +
</button>
<i>
  b
</i>
<em>
  const1
</em>
<button
  class="inc"
>
  +
</button>
<i>
  dyn
</i>
<em>
  u1
</em>
<button
  class="inc"
>
  +
</button>
<button
  id="t"
>
  toggle
</button>
```
## Change
```
INSERT: em:nth-of-type(1), button:nth-of-type(1), i:nth-of-type(1)
UPDATE: em:nth-of-type(1)::text@5 "" => "1"
```
## Console
```
LOG "inner effect" "const"
```

# Update
```js
document.querySelector(".inc").click();
```
```html
<em>
  const2
</em>
<button
  class="inc"
>
  +
</button>
<i>
  b
</i>
<em>
  const1
</em>
<button
  class="inc"
>
  +
</button>
<i>
  dyn
</i>
<em>
  u1
</em>
<button
  class="inc"
>
  +
</button>
<button
  id="t"
>
  toggle
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text@5 "1" => "2"
```

# Update
```js
document.querySelector("#t").click();
```
```html
<em>
  const2
</em>
<button
  class="inc"
>
  +
</button>
<i>
  b
</i>
<div
  label="dyn"
/>
<div
  isopen=""
  text="u"
/>
<button
  id="t"
>
  toggle
</button>
```
## Change
```
REMOVE: .inc
REMOVE: .inc
REMOVE: em
REMOVE: em
REMOVE: i
INSERT: div:nth-of-type(1)
UPDATE: div:nth-of-type(1)[label] null => "dyn"
INSERT: div:nth-of-type(2)
UPDATE: div:nth-of-type(2)[isopen] null => ""
UPDATE: div:nth-of-type(2)[text] null => "u"
```

# Update `{"show":true,"label":"c"}`
```html
<em>
  const2
</em>
<button
  class="inc"
>
  +
</button>
<i>
  c
</i>
<div
  label="dyn"
/>
<div
  isopen=""
  text="u"
/>
<button
  id="t"
>
  toggle
</button>
```
## Change
```
UPDATE: i::text "b" => "c"
```

# Update `{"show":false,"label":"d"}`
```html
<div
  label="dyn"
/>
<div
  isopen=""
  text="u"
/>
<button
  id="t"
>
  toggle
</button>
```
## Change
```
REMOVE: button
REMOVE: em
REMOVE: i
```

# Update `{"show":true,"label":"e"}`
```html
<em>
  const1
</em>
<button
  class="inc"
>
  +
</button>
<i>
  e
</i>
<div
  label="dyn"
/>
<div
  isopen=""
  text="u"
/>
<button
  id="t"
>
  toggle
</button>
```
## Change
```
INSERT: em, .inc, i
UPDATE: em::text@5 "" => "1"
```
## Console
```
LOG "inner effect" "const"
```

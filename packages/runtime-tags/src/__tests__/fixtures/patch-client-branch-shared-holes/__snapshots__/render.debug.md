# Render `{"show":false,"label":"a","tag":"span","flag":true}`

# Update `{"show":true,"label":"b","tag":"span","flag":true}`
```html
<section>
  <button>
    clear
  </button>
  <i>
    b
  </i>
  <button>
    own
  </button>
  <span>
    s
  </span>
  <span>
    t
  </span>
  <button>
    press
  </button>
  <button>
    press
  </button>
  <span>
    function
  </span>
  <i>
    b
  </i>
  <button>
    own
  </button>
  <span>
    s
  </span>
  <span>
    t
  </span>
  <button>
    press
  </button>
  <button>
    press
  </button>
  <span>
    function
  </span>
</section>
```
## Change
```
INSERT: section
INSERT: section > i:nth-of-type(1)
UPDATE: section > i:nth-of-type(1)::text " " => "b"
INSERT: section > span:nth-of-type(1)
INSERT: section > span:nth-of-type(2)
UPDATE: section > span:nth-of-type(3)::text " " => "function"
INSERT: section > i:nth-of-type(2)
UPDATE: section > i:nth-of-type(2)::text " " => "b"
INSERT: section > span:nth-of-type(4)
INSERT: section > span:nth-of-type(5)
UPDATE: section > span:nth-of-type(6)::text " " => "function"
```

# Update
```js
for (const e of d.querySelectorAll(
  "section > :not(:first-child)",
)) {
  e.click();
}
```
## Console
```
LOG "own" "b"
LOG "static"
LOG "top" "b"
LOG "press" "b"
LOG "h" "b"
LOG "own" "b"
LOG "static"
LOG "top" "b"
LOG "press" "b"
LOG "h" "b"
```

# Update `{"show":true,"label":"c","tag":"em","flag":false}`
```html
<section>
  <button>
    clear
  </button>
  <b
    x="1"
  />
  <button>
    own
  </button>
  <em>
    s
  </em>
  <em>
    t
  </em>
  <button>
    press
  </button>
  <button>
    press
  </button>
  <span>
    function
  </span>
  <b
    x="1"
  />
  <button>
    own
  </button>
  <em>
    s
  </em>
  <em>
    t
  </em>
  <button>
    press
  </button>
  <button>
    press
  </button>
  <span>
    function
  </span>
</section>
```
## Change
```
REMOVE: section > i
REMOVE: section > i
REMOVE: section > span
REMOVE: section > span
REMOVE: section > span
REMOVE: section > span
INSERT: section > b:nth-of-type(1)
UPDATE: section > b:nth-of-type(1)[x] null => "1"
INSERT: section > em:nth-of-type(1)
INSERT: section > em:nth-of-type(2)
INSERT: section > b:nth-of-type(2)
UPDATE: section > b:nth-of-type(2)[x] null => "1"
INSERT: section > em:nth-of-type(3)
INSERT: section > em:nth-of-type(4)
```

# Update
```js
for (const e of d.querySelectorAll(
  "section > :not(:first-child)",
)) {
  e.click();
}
```
## Console
```
LOG "own" "c"
LOG "static"
LOG "top" "c"
LOG "press" "c"
LOG "h" "c"
LOG "own" "c"
LOG "static"
LOG "top" "c"
LOG "press" "c"
LOG "h" "c"
```

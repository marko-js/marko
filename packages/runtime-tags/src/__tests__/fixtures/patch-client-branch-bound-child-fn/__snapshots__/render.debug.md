# Render `{"show":false,"label":"a","tag":"span"}`

# Update `{"show":true,"label":"b","tag":"span"}`
```html
<section>
  <button>
    clear
  </button>
  <span>
    b
  </span>
  <span>
    b
  </span>
</section>
```
## Change
```
INSERT: section
INSERT: section > span:nth-of-type(1)
UPDATE: section > span:nth-of-type(1)::text " " => "b"
INSERT: section > span:nth-of-type(2)
UPDATE: section > span:nth-of-type(2)::text " " => "b"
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
LOG "x" "b"
LOG "x" "b"
```

# Update `{"show":true,"label":"c","tag":"i"}`
```html
<section>
  <button>
    clear
  </button>
  <i>
    c
  </i>
  <i>
    c
  </i>
</section>
```
## Change
```
REMOVE: section > span
REMOVE: section > span
INSERT: section > i:nth-of-type(1)
UPDATE: section > i:nth-of-type(1)::text " " => "c"
INSERT: section > i:nth-of-type(2)
UPDATE: section > i:nth-of-type(2)::text " " => "c"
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
LOG "x" "c"
LOG "x" "c"
```

# Render `{"show":false,"label":"a","tag":"span"}`

# Update `{"show":true,"label":"b","tag":"span"}`
```html
<section>
  <button>
    clear
  </button>
  <span>
    <b>
      b
    </b>
  </span>
</section>
```
## Change
```
INSERT: section
INSERT: section > span
INSERT: section > span > b
UPDATE: section > span > b::text " " => "b"
```

# Update
```js
for (const e of d.querySelectorAll("section b")) e.click();
```
## Console
```
LOG "inner" "b"
```

# Update `{"show":true,"label":"c","tag":"i"}`
```html
<section>
  <button>
    clear
  </button>
  <i>
    <b>
      c
    </b>
  </i>
</section>
```
## Change
```
REMOVE: section > span
INSERT: section > i
INSERT: section > i > b
UPDATE: section > i > b::text " " => "c"
```

# Update
```js
for (const e of d.querySelectorAll("section b")) e.click();
```
## Console
```
LOG "inner" "c"
```

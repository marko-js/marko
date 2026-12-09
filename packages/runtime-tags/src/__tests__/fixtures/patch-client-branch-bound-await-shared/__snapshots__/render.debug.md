# Render `{"show":false,"label":"a","tag":"span","p":{}}`

# Update `{"show":true,"label":"b","tag":"span","p":{"value":"y"}}`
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
  <span>
    <b>
      b
    </b>
  </span>
  y
</section>
```
## Change
```
INSERT: section
INSERT: section > span:nth-of-type(1)
INSERT: section > span:nth-of-type(1) > b
UPDATE: section > span:nth-of-type(1) > b::text " " => "b"
INSERT: section > span:nth-of-type(2)
INSERT: section > span:nth-of-type(2) > b
UPDATE: section > span:nth-of-type(2) > b::text " " => "b"
INSERT: section::text("y")
UPDATE: section::text "" => "y"
```

# Update
```js
for (const e of d.querySelectorAll("section b")) e.click();
```
## Console
```
LOG "inner" "b"
LOG "inner" "b"
```

# Update `{"show":true,"label":"c","tag":"i","p":{"value":"z"}}`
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
  <i>
    <b>
      c
    </b>
  </i>
  z
</section>
```
## Change
```
REMOVE: section > span
REMOVE: section > span
REMOVE: section::text("z")
INSERT: section > i:nth-of-type(1)
INSERT: section > i:nth-of-type(1) > b
UPDATE: section > i:nth-of-type(1) > b::text " " => "c"
INSERT: section > i:nth-of-type(2), section::text("z")
```

# Update
```js
for (const e of d.querySelectorAll("section b")) e.click();
```
## Console
```
LOG "inner" "c"
LOG "inner" "c"
```

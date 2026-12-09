# Render `{"early":false,"$global":{"theme":"t","serializedGlobals":["theme"]}}`
```html
<p>
  ok
</p>
```

# Update `{"early":true,"$global":{"theme":"t","serializedGlobals":["theme"]}}`
```html
<div>
  a
  <b
    class="t"
  >
    cursor
  </b>
  b
  <b
    class="t"
  >
    cursor
  </b>
</div>
```
## Change
```
REMOVE: p
INSERT: div
```

# Update assertTheme

# Update `{"early":true,"$global":{"theme":"u","serializedGlobals":["theme"]}}`
```html
<div>
  a
  <b
    class="u"
  >
    cursor
  </b>
  b
  <b
    class="u"
  >
    cursor
  </b>
</div>
```
## Change
```
REMOVE: div > b
REMOVE: div > b
REMOVE: div::text("a")
REMOVE: div::text("b")
INSERT: div::text("a"), div > b:nth-of-type(1), div::text("b"), div > b:nth-of-type(2)
```

# Update assertTheme

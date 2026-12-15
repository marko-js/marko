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
REMOVE: div
INSERT: div
```

# Update assertTheme

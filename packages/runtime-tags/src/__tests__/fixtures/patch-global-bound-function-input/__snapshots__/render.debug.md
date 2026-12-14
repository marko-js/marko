# Render `{"match":{},"$global":{"theme":"dark","serializedGlobals":["theme"]}}`
```html
<button>
  edit
</button>
<div>
  a
  <b
    class="dark"
  >
    x
  </b>
  b
  <b
    class="dark"
  >
    x
  </b>
</div>
```

# Update `{"match":{},"$global":{"theme":"dark","serializedGlobals":["theme"]}}`
```html
<button>
  edit
</button>
<div>
  <b
    class="dark"
  >
    a
  </b>
  xbx
</div>
```
## Change
```
REMOVE: div > .dark
REMOVE: div > .dark
REMOVE: div::text("a")
REMOVE: div::text("b")
INSERT: .dark, div::text("xbx")
```

# Update check

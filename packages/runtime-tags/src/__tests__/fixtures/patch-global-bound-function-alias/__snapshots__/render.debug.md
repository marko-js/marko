# Render `{"$global":{"theme":"light","serializedGlobals":["theme"]}}`
```html
<button>
  edit
</button>
<div>
  a
  <b
    class="light"
  >
    x
  </b>
  b
  <b
    class="light"
  >
    x
  </b>
</div>
```

# Update `{"$global":{"theme":"dark","serializedGlobals":["theme"]}}`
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
## Change
```
REMOVE: div > b
REMOVE: div > b
REMOVE: div::text("a")
REMOVE: div::text("b")
INSERT: div::text("a"), div > b:nth-of-type(1), div::text("b"), div > b:nth-of-type(2)
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  edit
</button>
<div>
  <b
    class="dark"
  >
    x
  </b>
  a
</div>
```
## Change
```
REMOVE: div > .dark
REMOVE: div > .dark
REMOVE: div::text("a")
REMOVE: div::text("b")
INSERT: .dark, div::text("a")
```

# Update `{"$global":{"theme":"light","serializedGlobals":["theme"]}}`
```html
<button>
  edit
</button>
<div>
  <b
    class="light"
  >
    x
  </b>
  a
</div>
```
## Change
```
REMOVE: div > b
REMOVE: div::text("a")
INSERT: .light, div::text("a")
```

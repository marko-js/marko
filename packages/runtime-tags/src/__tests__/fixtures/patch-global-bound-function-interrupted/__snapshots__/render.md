# Render `{"$global":{"user":{"theme":"light","name":"a"},"serializedGlobals":["user"]},"pending":"done"}`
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

# Update `{"$global":{"user":{"theme":"dark","name":"a"},"serializedGlobals":["user"]},"pending":{"value":"done"}}`
```html
<button>
  edit
</button>
waiting
```
## Change
```
REMOVE: div
INSERT: ::text("waiting")
```

# Update supersede

# Update `{"$global":{"user":{"theme":"dark","name":"a"},"serializedGlobals":["user"]},"pending":{"value":"done"}}`

# Update `{"$global":{"user":{"theme":"dark","name":"b"},"locale":"en","serializedGlobals":["locale"]},"pending":{"value":"done"}}`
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
REMOVE: ::text("waiting")
INSERT: div
```

# Update checkTheme

# Update `{"$global":{"user":{"theme":"dark","name":"b"},"serializedGlobals":["user"]},"pending":"done"}`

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

# Update `{"$global":{"user":{"theme":"light","name":"b"},"serializedGlobals":["user"]},"pending":"done"}`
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

# Render `{"$global":{"user":{"theme":"light","name":"a"},"locale":"en","serializedGlobals":["user","locale"]}}`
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
## Console
```
LOG "en"
LOG "light"
LOG "<b class=light>x</b>"
```

# Update `{"$global":{"user":{"theme":"light","name":"b"},"locale":"en","serializedGlobals":["user","locale"]}}`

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
    class="light"
  >
    x
  </b>
  a
</div>
```
## Change
```
REMOVE: div > .light
REMOVE: div > .light
REMOVE: div::text("a")
REMOVE: div::text("b")
INSERT: .light, div::text("a")
```

# Update `{"$global":{"user":{"theme":"dark","name":"b"},"locale":"en","serializedGlobals":["user","locale"]}}`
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
REMOVE: div > b
REMOVE: div::text("a")
INSERT: .dark, div::text("a")
```
## Console
```
LOG "<b class=dark>x</b>"
LOG "dark"
```

# Update `{"$global":{"user":{"theme":"dark","name":"c"},"locale":"en","serializedGlobals":["user","locale"]}}`

# Update `{"$global":{"user":{"theme":"dark","name":"c"},"locale":"fr","serializedGlobals":["user","locale"]}}`
## Console
```
LOG "fr"
```

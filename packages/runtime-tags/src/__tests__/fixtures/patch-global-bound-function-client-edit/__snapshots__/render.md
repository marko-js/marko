# Render `{"$global":{"theme":"a","other":1,"serializedGlobals":["theme","other"]}}`
```html
<button>
  edit
</button>
<div>
  a
  <b
    class="a"
  >
    x
  </b>
  b
  <b
    class="a"
  >
    x
  </b>
</div>
```

# Update verify

# Update `{"$global":{"theme":"a","other":2,"serializedGlobals":["theme","other"]}}`

# Update verify

# Update `{"$global":{"theme":"b","other":2,"serializedGlobals":["theme","other"]}}`
```html
<button>
  edit
</button>
<div>
  a
  <b
    class="b"
  >
    x
  </b>
  b
  <b
    class="b"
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

# Update verify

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
    class="client"
  >
    x
  </b>
  a
</div>
```
## Change
```
REMOVE: div > b
REMOVE: div > b
REMOVE: div::text("a")
REMOVE: div::text("b")
INSERT: .client, div::text("a")
```

# Update verify

# Update `{"$global":{"theme":"b","other":2,"serializedGlobals":["theme","other"]}}`
```html
<button>
  edit
</button>
<div>
  <b
    class="b"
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
INSERT: .b, div::text("a")
```

# Update verify

# Update `{"$global":{"theme":"c","other":3,"serializedGlobals":["theme","other"]}}`
```html
<button>
  edit
</button>
<div>
  <b
    class="c"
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
INSERT: .c, div::text("a")
```

# Update verify

# Update `{"$global":{"theme":"c","other":4,"serializedGlobals":["theme","other"]}}`

# Update verify

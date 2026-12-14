# Render `{"msg":"a","promise":{"value":"one"}}`
```html
<button>
  0
</button>
<em>
  loading
</em>
```

# Update `{"msg":"b","promise":{"value":"two"}}`

# Update supersede

# Update `{"msg":"b","promise":{"value":"two"}}`

# Update
```html
<button>
  0
</button>
<div
  id="done"
>
  a one 0
</div>
```
## Change
```
REMOVE: em
INSERT: #done
INSERT: #done::text("a")
INSERT: #done::text(" ")
INSERT: #done::text("one")
INSERT: #done::text(" ")
INSERT: #done::text("0")
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  1
</button>
<div
  id="done"
>
  a one 0
</div>
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update `{"msg":"c","promise":{"value":"three"}}`
```html
<button>
  1
</button>
<div
  id="done"
>
  c three 1
</div>
```
## Change
```
UPDATE: #done::text@0 "a" => "c"
UPDATE: #done::text@2 "one" => "three"
UPDATE: #done::text@8 "0" => "1"
```

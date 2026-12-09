# Render `{"promise":{},"label":"a"}`
```html
<button>
  fail
</button>
<p>
  a:a
</p>
<b>
  a
</b>
<s>
  a
</s>
```

# Update
```js
document.querySelector("button").click();
```

# Update
```html
<button>
  fail
</button>
<b>
  a
</b>
<s>
  a
</s>
```
## Change
```
REMOVE: p
```

# Update
```html
<button>
  fail
</button>
<em>
  caught
</em>
<b>
  a
</b>
<s>
  a
</s>
```
## Change
```
INSERT: em
```

# Update `{"promise":{},"label":"b"}`
```html
<button>
  fail
</button>
<em>
  caught
</em>
<b>
  b
</b>
<i>
  server caught
</i>
```
## Change
```
REMOVE: s
UPDATE: b::text "a" => "b"
INSERT: i
```

# Render `{"msg":"a","promise":{"value":"x"},"second":{"value":"y"}}`
```html
<button>
  retry 1
</button>
Loading
<output>
  a
</output>
```

# Update `{"msg":"b","promise":"x","second":"s"}`
```html
<button>
  retry 1
</button>
Loading
<output>
  b
</output>
```
## Change
```
UPDATE: output::text "a" => "b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  retry 2
</button>
<b>
  nope
</b>
<output>
  b
</output>
```
## Change
```
REMOVE: ::text("Loading")
UPDATE: button::text@6 "1" => "2"
INSERT: b
```

# Update
```html
<button>
  retry 2
</button>
<b>
  nope
</b>
<output>
  b
</output>
```
## Change
```
INSERT: t > em::text(" ")
INSERT: t > em::text("a")
INSERT: t > em::text("x")
```

# Update
```html
<button>
  retry 2
</button>
<b>
  nope
</b>
<output>
  b
</output>
```
## Change
```
INSERT: t > p::text("y")
```

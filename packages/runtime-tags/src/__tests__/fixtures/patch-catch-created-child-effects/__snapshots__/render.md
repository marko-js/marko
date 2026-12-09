# Render `{"msg":"a"}`
```html
<button>
  0
</button>
<p>
  a
</p>
```

# Update
```js
container.querySelector("button").click();
```
```html
<button>
  1
</button>
<p>
  a
</p>
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update `{"fail":true,"msg":"b"}`
```html
<button>
  1
</button>
<span>
  b
</span>
```
## Change
```
REMOVE: p
INSERT: span
```
## Console
```
LOG "setup"
LOG "message" "b"
LOG "label" "b"
LOG "count" 1
```

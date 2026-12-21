# Render `{"n":0}`
```html
<button>
  0
</button>
Item 0 is unavailable
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  1
</button>
Item 0 is unavailable
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update `{"n":1}`
```html
<button>
  1
</button>
<p>
  Reviews of 1
</p>
<p>
  Details of 1
</p>
```
## Change
```
REMOVE: ::text(" is unavailable")
REMOVE: ::text("0")
REMOVE: ::text("Item ")
INSERT: p:nth-of-type(1)
INSERT: p:nth-of-type(2)
```

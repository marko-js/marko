# Render `{"on":false,"show":true,"$global":{"g":"g0"}}`
```html
<i />
<p>
  ig0
</p>
```

# Update `{"on":true,"show":true,"$global":{"g":"g1"}}`
```html
<b />
<p>
  bg1
</p>
<button>
  x
</button>
<button
  class="check"
>
  Click
</button>
```
## Change
```
REMOVE: i
INSERT: b
UPDATE: p::text "ig0" => "bg1"
INSERT: button:nth-of-type(1), .check
```

# Update
```js
doc.querySelector(".check").click();
```
```html
<b />
<p>
  bg1
</p>
<button>
  clicked
</button>
<button
  class="check"
>
  Click
</button>
```
## Change
```
REMOVE: button:nth-of-type(1)::text("x")
INSERT: button:nth-of-type(1)::text("clicked")
```

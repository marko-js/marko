# Render `{"show":false,"a":"a1"}`

# Update `{"show":true,"a":"a2"}`
```html
<p>
  a2
</p>
<button>
  +
</button>
```
## Change
```
INSERT: #document > html > head > title
INSERT: #document > html > head > title::text("a20")
INSERT: p, button
UPDATE: p::text " " => "a2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<p>
  a2
</p>
<button>
  +
</button>
```
## Change
```
REMOVE: #document > html > head > title::text("a20")
INSERT: #document > html > head > title::text("a21")
```

# Update `{"show":true,"a":"a3"}`
```html
<p>
  a3
</p>
<button>
  +
</button>
```
## Change
```
REMOVE: #document > html > head > title::text("a21")
INSERT: #document > html > head > title::text("a31")
UPDATE: p::text "a2" => "a3"
```

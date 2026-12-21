# Render `{"$global":{"flag":"a"}}`
```html
<button>
  toggle
</button>
<p>
  k!a
</p>
```

# Update `{"$global":{"flag":"b"}}`
```html
<button>
  toggle
</button>
<p>
  k!b
</p>
```
## Change
```
UPDATE: p::text "k!a" => "k!b"
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<p>
  k?b
</p>
```
## Change
```
UPDATE: p::text "k!b" => "k?b"
```

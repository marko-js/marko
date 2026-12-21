# Render `{"$global":{"flag":"a"}}`
```html
<button>
  more
</button>
<p>
  k!a
</p>
```

# Update `{"$global":{"flag":"b"}}`
```html
<button>
  more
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
  more
</button>
<p>
  kk!b
</p>
```
## Change
```
UPDATE: p::text "k!b" => "kk!b"
```

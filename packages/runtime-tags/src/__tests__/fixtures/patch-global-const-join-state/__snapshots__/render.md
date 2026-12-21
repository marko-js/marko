# Render `{"$global":{"flag":"a"}}`
```html
<button>
  more
</button>
<p>
  ka
</p>
```

# Update `{"$global":{"flag":"b"}}`
```html
<button>
  more
</button>
<p>
  kb
</p>
```
## Change
```
UPDATE: p::text "ka" => "kb"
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
  kkb
</p>
```
## Change
```
UPDATE: p::text "kb" => "kkb"
```

# Render `{"v":"a"}`
```html
<span>
  a
</span>
<p>
  a
</p>
<button>
  +
</button>
```

# Update `{"v":"b"}`

# Update assertParagraphText

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  a!
</span>
<p>
  a!
</p>
<button>
  +
</button>
```
## Change
```
UPDATE: span::text "a" => "a!"
UPDATE: p::text "a" => "a!"
```

# Update assertParagraphText

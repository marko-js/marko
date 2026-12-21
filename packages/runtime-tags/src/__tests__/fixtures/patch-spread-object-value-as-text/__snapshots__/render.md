# Render `{"attrs":{"title":{"v":"a"},"style":{"color":{"v":"a"}}}}`
```html
<div
  style="color:label-a"
  title="label-a"
>
  x
</div>
```

# Update `{"attrs":{"title":{"v":"b"},"style":{"color":{"v":"b"}}}}`
```html
<div
  style="color:label-b"
  title="label-b"
>
  x
</div>
```
## Change
```
UPDATE: div[style] "color:label-a" => "color:label-b"
UPDATE: div[title] "label-a" => "label-b"
```

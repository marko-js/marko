# Render `{"name":"Ann","id":1}`
```html
<b>
  Ann
</b>
<p>
  undefined 1
</p>
<i>
  undefined
</i>
```

# Update `{"name":"Bob","id":2}`
```html
<b>
  Bob
</b>
<p>
  undefined 2
</p>
<i>
  undefined
</i>
```
## Change
```
UPDATE: b::text "Ann" => "Bob"
UPDATE: p::text@10 "1" => "2"
```

# Render `{"show":false}`
```html
<button
  class="label"
>
  label
</button>
```

# Update `{"show":true}`
```html
<button
  class="label"
>
  label
</button>
<button>
  v:a
</button>
```
## Change
```
INSERT: button:nth-of-type(2)
UPDATE: button:nth-of-type(2)::text " " => "v:a"
```

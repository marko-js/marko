# Render `{"show":true}`
```html
<i>
  one
</i>
<input
  id="sM_-after"
/>
<label
  for="sM_-after"
>
  after a!
</label>
```

# Update `{"show":false}`
```html
<input
  id="sM_-after"
/>
<label
  for="sM_-after"
>
  after 
</label>
```
## Change
```
REMOVE: i
UPDATE: label::text "a!" => ""
```

# Update `{"show":true}`
```html
<i>
  one
</i>
<input
  id="sM_-after"
/>
<label
  for="sM_-after"
>
  after a!
</label>
```
## Change
```
INSERT: i
UPDATE: label::text@6 "" => "a!"
```

# Render `{"$global":{"n":5}}`
```html
<label
  for="sM_TT1A"
>
  field
</label>
<input
  id="sM_TT1A"
/>
<span
  class="v"
>
  5
</span>
<button
  class="inc"
>
  +
</button>
```

# Update checkIds

# Update
```js
document.querySelector("button").click();
```
```html
<label
  for="sM_TT1A"
>
  field
</label>
<input
  id="sM_TT1A"
/>
<span
  class="v"
>
  6
</span>
<button
  class="inc"
>
  +
</button>
```
## Change
```
UPDATE: .v::text "5" => "6"
```

# Update `{"$global":{"n":6}}`
```html
<label
  for="sM_TT1A"
>
  field
</label>
<input
  id="sM_TT1A"
/>
<span
  class="v"
>
  5
</span>
<button
  class="inc"
>
  +
</button>
```
## Change
```
UPDATE: .v::text "6" => "5"
```

# Update checkIds

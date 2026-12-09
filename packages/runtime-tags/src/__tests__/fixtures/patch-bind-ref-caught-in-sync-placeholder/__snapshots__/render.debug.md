# Render `{"show":true,"items":[{"id":"a","label":"A1"}],"boom":true,"late":{}}`
```html
<strong>
  caught
</strong>
<em>
  l1
</em>
<button
  class="call"
>
  none
</button>
```

# Update `{"show":true,"items":[{"id":"a","label":"A2"},{"id":"b","label":"B2"}],"boom":false,"late":{}}`
```html
<strong>
  caught
</strong>
<em>
  l2
</em>
<button
  class="call"
>
  none
</button>
```
## Change
```
UPDATE: em::text "l1" => "l2"
```

# Update
```js
document.querySelectorAll(selector)[row].click();
```
```html
<strong>
  caught
</strong>
<em>
  l2
</em>
<button
  class="call"
>
  nothing held
</button>
```
## Change
```
UPDATE: .call::text "none" => "nothing held"
```

# Update assertCalledText

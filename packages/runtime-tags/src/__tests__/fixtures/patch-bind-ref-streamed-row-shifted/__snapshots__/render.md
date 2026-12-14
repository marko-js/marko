# Render `{"rows":[{"id":"x","items":{"value":[{"id":"a","label":"A1"},{"id":"b","label":"B1"}]}}]}`
```html
<em>
  loading
</em>
<button
  class="call"
>
  none
</button>
```

# Update `{"rows":[{"id":"x","items":{}}]}`

# Update `{"rows":[{"id":"w","items":{}},{"id":"x","items":{}}]}`
```html
<button
  class="hold"
>
  hold C3
</button>
<em>
  loading
</em>
<button
  class="call"
>
  none
</button>
```
## Change
```
INSERT: .hold
```

# Update
```html
<button
  class="hold"
>
  hold C3
</button>
<button
  class="hold"
>
  hold A3
</button>
<button
  class="hold"
>
  hold B3
</button>
<button
  class="call"
>
  none
</button>
```
## Change
```
REMOVE: em
INSERT: button:nth-of-type(2), button:nth-of-type(3)
INSERT: button:nth-of-type(2)::text("hold ")
INSERT: button:nth-of-type(2)::text("A3")
UPDATE: button:nth-of-type(2)::text@5 "A1" => "A3"
INSERT: button:nth-of-type(3)::text("hold ")
INSERT: button:nth-of-type(3)::text("B3")
UPDATE: button:nth-of-type(3)::text@5 "B1" => "B3"
```

# Update
```js
document.querySelectorAll(selector)[row].click();
```

# Update
```js
document.querySelectorAll(selector)[row].click();
```
```html
<button
  class="hold"
>
  hold C3
</button>
<button
  class="hold"
>
  hold A3
</button>
<button
  class="hold"
>
  hold B3
</button>
<button
  class="call"
>
  B3
</button>
```
## Change
```
UPDATE: .call::text "none" => "B3"
```

# Update assertCalledText

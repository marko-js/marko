# Render `{"items":[{"id":"a","label":"A1"}]}`
```html
<button
  class="hold"
>
  hold A1
</button>
<button
  class="call"
>
  none
</button>
```

# Update `{"items":[{"id":"a","label":"A2"},{"id":"b","label":"B2"}]}`
```html
<button
  class="hold"
>
  hold A2
</button>
<button
  class="hold"
>
  hold B2
</button>
<button
  class="call"
>
  none
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text@5 "A1" => "A2"
INSERT: button:nth-of-type(2)
UPDATE: button:nth-of-type(2)::text@5 "" => "B2"
```

# Update
```js
document.querySelectorAll(selector)[row].click();
```

# Update `{"items":[{"id":"a","label":"A3"}]}`
```html
<button
  class="hold"
>
  hold A3
</button>
<button
  class="call"
>
  none
</button>
```
## Change
```
REMOVE: .hold
UPDATE: .hold::text@5 "A2" => "A3"
```

# Update `{"items":[{"id":"a","label":"A4"},{"id":"b","label":"B4"}]}`
```html
<button
  class="hold"
>
  hold A4
</button>
<button
  class="hold"
>
  hold B4
</button>
<button
  class="call"
>
  none
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text@5 "A3" => "A4"
INSERT: button:nth-of-type(2)
UPDATE: button:nth-of-type(2)::text@5 "" => "B4"
```

# Update
```js
document.querySelectorAll(selector)[row].click();
```
```html
<button
  class="hold"
>
  hold A4
</button>
<button
  class="hold"
>
  hold B4
</button>
<button
  class="call"
>
  B2
</button>
```
## Change
```
UPDATE: .call::text "none" => "B2"
```

# Update assertCalledText

# Render `{"items":{"value":[{"id":"a","label":"A1"},{"id":"b","label":"B1"}]}}`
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

# Update `{"items":{}}`

# Update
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
REMOVE: em
INSERT: button:nth-of-type(1), button:nth-of-type(2)
INSERT: button:nth-of-type(1)::text("hold ")
INSERT: button:nth-of-type(1)::text("A2")
UPDATE: button:nth-of-type(1)::text@5 "A1" => "A2"
INSERT: button:nth-of-type(2)::text("hold ")
INSERT: button:nth-of-type(2)::text("B2")
UPDATE: button:nth-of-type(2)::text@5 "B1" => "B2"
```

# Update
```js
document.querySelectorAll(selector)[row].click();
```

# Update `{"items":{}}`
```html
<button
  class="hold"
>
  hold B3
</button>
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
REMOVE: button
INSERT: button:nth-of-type(1)
UPDATE: button:nth-of-type(1)::text@5 "B2" => "B3"
UPDATE: button:nth-of-type(2)::text@5 "A2" => "A3"
```

# Update
```js
document.querySelectorAll(selector)[row].click();
```
```html
<button
  class="hold"
>
  hold B3
</button>
<button
  class="hold"
>
  hold A3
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

# Render `{"items":[{"id":"a","label":"A1"}]}`
```html
<button
  class="hold"
>
  hold A1
</button>
<button
  class="fail"
>
  fail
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
  class="fail"
>
  fail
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

# Update
```js
document.querySelectorAll(selector)[row].click();
```
```html
<strong>
  caught
</strong>
<button
  class="fail"
>
  fail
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
REMOVE: button
INSERT: strong
```

# Update
```js
document.querySelectorAll(selector)[row].click();
```
```html
<strong>
  caught
</strong>
<button
  class="fail"
>
  fail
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

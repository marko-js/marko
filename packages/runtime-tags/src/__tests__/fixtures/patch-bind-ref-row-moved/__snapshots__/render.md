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
  class="call"
>
  none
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
INSERT: button:nth-of-type(3), button:nth-of-type(4)
UPDATE: button:nth-of-type(3)::text@5 "" => "B2"
UPDATE: button:nth-of-type(4)::text " " => "none"
```

# Update
```js
document.querySelectorAll(selector)[row].click();
```

# Update `{"items":[{"id":"b","label":"B3"},{"id":"a","label":"A3"}]}`
```html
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
REMOVE: button
INSERT: button:nth-of-type(1), button:nth-of-type(2)
UPDATE: button:nth-of-type(1)::text@5 "B2" => "B3"
UPDATE: button:nth-of-type(3)::text@5 "A2" => "A3"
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
  class="call"
>
  B3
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
UPDATE: button:nth-of-type(2)::text "none" => "B3"
```

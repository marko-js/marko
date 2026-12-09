# Render `{"data":{"value":{"first":true,"label":"A1"}}}`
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

# Update `{"data":{}}`

# Update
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
```
## Change
```
INSERT: .hold
REMOVE: .hold
REMOVE: em
INSERT: .hold
INSERT: .hold::text("A1")
INSERT: .hold::text("hold ")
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
  hold A2
</button>
<button
  class="call"
>
  second:A2
</button>
```
## Change
```
UPDATE: .call::text "none" => "second:A2"
```

# Update assertCalledText

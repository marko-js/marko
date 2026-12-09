# Render `{"outer":{"value":"o1"},"items":{"value":[{"id":"a","label":"A1"},{"id":"b","label":"B1"}]}}`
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

# Update `{"outer":{},"items":{}}`

# Update
```html
<h2>
  o2
</h2>
<em>
  inner
</em>
<button
  class="call"
>
  none
</button>
```
## Change
```
REMOVE: em
INSERT: h2, em
INSERT: h2::text("o2")
UPDATE: h2::text "o1" => "o2"
INSERT: em::text("inner")
```

# Update
```html
<h2>
  o2
</h2>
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

# Update `{"outer":{},"items":{}}`
```html
<h2>
  o3
</h2>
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
UPDATE: h2::text "o2" => "o3"
UPDATE: .hold::text@5 "A2" => "A3"
```

# Update
```js
document.querySelectorAll(selector)[row].click();
```
```html
<h2>
  o3
</h2>
<button
  class="hold"
>
  hold A3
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

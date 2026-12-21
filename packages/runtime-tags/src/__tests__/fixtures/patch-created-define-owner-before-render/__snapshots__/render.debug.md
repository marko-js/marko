# Render
```html
<button
  class="rename"
>
  rename
</button>
```

# Update `{"error":"x"}`
```html
<button
  class="rename"
>
  rename
</button>
<button
  class="inc"
>
  label0
</button>
<button
  class="inc"
>
  rlabel0
</button>
<button
  class="inc"
>
  rlabel0
</button>
```
## Change
```
INSERT: button:nth-of-type(2), button:nth-of-type(3), button:nth-of-type(4)
UPDATE: button:nth-of-type(2)::text " " => "label0"
UPDATE: button:nth-of-type(3)::text " " => "rlabel0"
UPDATE: button:nth-of-type(4)::text " " => "rlabel0"
```

# Update
```js
document.querySelector("button.rename").click();
```
```html
<button
  class="rename"
>
  rename
</button>
<button
  class="inc"
>
  label!0
</button>
<button
  class="inc"
>
  rlabel!0
</button>
<button
  class="inc"
>
  rlabel!0
</button>
```
## Change
```
UPDATE: button:nth-of-type(2)::text "label0" => "label!0"
UPDATE: button:nth-of-type(3)::text "rlabel0" => "rlabel!0"
UPDATE: button:nth-of-type(4)::text "rlabel0" => "rlabel!0"
```

# Update `{"error":"y"}`

# Update
```js
for (const button of document.querySelectorAll(
  "button.inc",
)) {
  button.click();
}
```
```html
<button
  class="rename"
>
  rename
</button>
<button
  class="inc"
>
  label!1
</button>
<button
  class="inc"
>
  rlabel!1
</button>
<button
  class="inc"
>
  rlabel!1
</button>
```
## Change
```
UPDATE: button:nth-of-type(2)::text "label!0" => "label!1"
UPDATE: button:nth-of-type(3)::text "rlabel!0" => "rlabel!1"
UPDATE: button:nth-of-type(4)::text "rlabel!0" => "rlabel!1"
```

# Update
```html
<button
  class="rename"
>
  rename
</button>
```
## Change
```
REMOVE: button
REMOVE: button
REMOVE: button
```

# Update `{"error":"x"}`
```html
<button
  class="rename"
>
  rename
</button>
<button
  class="inc"
>
  label!0
</button>
<button
  class="inc"
>
  rlabel!0
</button>
<button
  class="inc"
>
  rlabel!0
</button>
```
## Change
```
INSERT: button:nth-of-type(2), button:nth-of-type(3), button:nth-of-type(4)
UPDATE: button:nth-of-type(2)::text " " => "label!0"
UPDATE: button:nth-of-type(3)::text " " => "rlabel!0"
UPDATE: button:nth-of-type(4)::text " " => "rlabel!0"
```

# Update
```js
document.querySelector("button.rename").click();
```
```html
<button
  class="rename"
>
  rename
</button>
<button
  class="inc"
>
  label!!0
</button>
<button
  class="inc"
>
  rlabel!!0
</button>
<button
  class="inc"
>
  rlabel!!0
</button>
```
## Change
```
UPDATE: button:nth-of-type(2)::text "label!0" => "label!!0"
UPDATE: button:nth-of-type(3)::text "rlabel!0" => "rlabel!!0"
UPDATE: button:nth-of-type(4)::text "rlabel!0" => "rlabel!!0"
```

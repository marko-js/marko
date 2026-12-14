# Render `{"rows":[]}`
```html
<button
  class="rename"
>
  rename
</button>
```

# Update `{"rows":[1,2]}`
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
<i>
  label
</i>
<button
  class="inc"
>
  label0
</button>
<i>
  label
</i>
```
## Change
```
INSERT: button:nth-of-type(2)
UPDATE: button:nth-of-type(2)::text " " => "label0"
INSERT: i:nth-of-type(1)
UPDATE: i:nth-of-type(1)::text " " => "label"
INSERT: button:nth-of-type(3)
UPDATE: button:nth-of-type(3)::text " " => "label0"
INSERT: i:nth-of-type(2)
UPDATE: i:nth-of-type(2)::text " " => "label"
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
<i>
  label!
</i>
<button
  class="inc"
>
  label!0
</button>
<i>
  label!
</i>
```
## Change
```
UPDATE: button:nth-of-type(2)::text "label0" => "label!0"
UPDATE: i:nth-of-type(1)::text "label" => "label!"
UPDATE: button:nth-of-type(3)::text "label0" => "label!0"
UPDATE: i:nth-of-type(2)::text "label" => "label!"
```

# Update `{"rows":[1,2,3]}`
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
<i>
  label!
</i>
<button
  class="inc"
>
  label!0
</button>
<i>
  label!
</i>
<button
  class="inc"
>
  label!0
</button>
<i>
  label!
</i>
```
## Change
```
INSERT: button:nth-of-type(4)
UPDATE: button:nth-of-type(4)::text " " => "label!0"
INSERT: i:nth-of-type(3)
UPDATE: i:nth-of-type(3)::text " " => "label!"
```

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
<i>
  label!
</i>
<button
  class="inc"
>
  label!1
</button>
<i>
  label!
</i>
<button
  class="inc"
>
  label!1
</button>
<i>
  label!
</i>
```
## Change
```
UPDATE: button:nth-of-type(2)::text "label!0" => "label!1"
UPDATE: button:nth-of-type(3)::text "label!0" => "label!1"
UPDATE: button:nth-of-type(4)::text "label!0" => "label!1"
```

# Update `{"rows":[]}`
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
REMOVE: i
REMOVE: i
REMOVE: i
```

# Update `{"rows":[1]}`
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
<i>
  label!
</i>
```
## Change
```
INSERT: .inc
UPDATE: .inc::text " " => "label!0"
INSERT: i
UPDATE: i::text " " => "label!"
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
<i>
  label!!
</i>
```
## Change
```
UPDATE: .inc::text "label!0" => "label!!0"
UPDATE: i::text "label!" => "label!!"
```

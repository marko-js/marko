# Render `{"show":false,"promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="count"
>
  0
</button>
<em>
  0:a
</em>
```
## Change
```
INSERT: .count, em
UPDATE: .count::text " " => "0"
UPDATE: em::text@0 "" => "0"
UPDATE: em::text@2 "" => "a"
```

# Update
```js
document.querySelector("button.count").click();
```
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="count"
>
  1
</button>
<em>
  1:a
</em>
```
## Change
```
UPDATE: .count::text "0" => "1"
UPDATE: em::text@0 "0" => "1"
```

# Update
```js
document.querySelector("button.swap").click();
```
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="count"
>
  1
</button>
<em>
  1:swapped
</em>
```
## Change
```
UPDATE: em::text@2 "a" => "swapped"
```

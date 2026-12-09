# Render `{"which":true,"label":"a"}`
```html
<button
  class="inc"
>
  a 0
</button>
<p>
  0
</p>
```

# Update
```js
document.querySelector(".inc").click();
```
```html
<button
  class="inc"
>
  a 1
</button>
<p>
  1
</p>
```
## Change
```
UPDATE: .inc::text@2 "0" => "1"
UPDATE: p::text "0" => "1"
```

# Update `{"which":false,"label":"b"}`
```html
<i>
  b
</i>
<p>
  -1
</p>
```
## Change
```
REMOVE: button
INSERT: i
UPDATE: i::text " " => "b"
UPDATE: p::text "1" => "-1"
```

# Update `{"which":true,"label":"c"}`
```html
<button
  class="inc"
>
  c 0
</button>
<p>
  0
</p>
```
## Change
```
REMOVE: i
INSERT: .inc
UPDATE: .inc::text@0 "" => "c"
UPDATE: .inc::text@2 "" => "0"
UPDATE: p::text "-1" => "0"
```

# Update `{"which":false,"label":"d"}`
```html
<i>
  d
</i>
<p>
  -1
</p>
```
## Change
```
REMOVE: button
INSERT: i
UPDATE: i::text " " => "d"
UPDATE: p::text "0" => "-1"
```

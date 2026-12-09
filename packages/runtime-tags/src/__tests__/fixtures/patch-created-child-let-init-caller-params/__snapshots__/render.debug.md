# Render `{"more":[],"x":1}`
```html
<button
  class="m"
>
  m
</button>
```

# Update `{"more":[{"id":"w"}],"x":2}`
```html
<button>
  0
</button>
<button>
  0
</button>
<button>
  0
</button>
<button>
  1
</button>
<button>
  0
</button>
<button>
  2
</button>
<button>
  0
</button>
<button>
  2
</button>
<button>
  2
</button>
<button
  class="m"
>
  m
</button>
```
## Change
```
INSERT: button:nth-of-type(1), button:nth-of-type(2), button:nth-of-type(3), button:nth-of-type(4), button:nth-of-type(5), button:nth-of-type(6), button:nth-of-type(7), button:nth-of-type(8), button:nth-of-type(9)
UPDATE: button:nth-of-type(1)::text " " => "0"
UPDATE: button:nth-of-type(2)::text " " => "0"
UPDATE: button:nth-of-type(3)::text " " => "0"
UPDATE: button:nth-of-type(4)::text " " => "1"
UPDATE: button:nth-of-type(5)::text " " => "0"
UPDATE: button:nth-of-type(6)::text " " => "2"
UPDATE: button:nth-of-type(7)::text " " => "0"
UPDATE: button:nth-of-type(8)::text " " => "2"
UPDATE: button:nth-of-type(9)::text " " => "2"
```

# Update
```js
document.querySelectorAll("button").forEach((button) => button.click());
```
```html
<button>
  1
</button>
<button>
  0
</button>
<button>
  2
</button>
<button>
  1
</button>
<button>
  3
</button>
<button>
  2
</button>
<button>
  3
</button>
<button>
  2
</button>
<button>
  12
</button>
<button
  class="m"
>
  m
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "0" => "1"
UPDATE: button:nth-of-type(3)::text "0" => "2"
UPDATE: button:nth-of-type(5)::text "0" => "3"
UPDATE: button:nth-of-type(7)::text "0" => "3"
UPDATE: button:nth-of-type(9)::text "2" => "12"
```

# Update `{"more":[{"id":"w"},{"id":"z"}],"x":3}`
```html
<button>
  1
</button>
<button>
  0
</button>
<button>
  2
</button>
<button>
  1
</button>
<button>
  3
</button>
<button>
  2
</button>
<button>
  3
</button>
<button>
  2
</button>
<button>
  12
</button>
<button>
  0
</button>
<button>
  1
</button>
<button>
  0
</button>
<button>
  1
</button>
<button>
  0
</button>
<button>
  4
</button>
<button>
  0
</button>
<button>
  3
</button>
<button>
  4
</button>
<button
  class="m"
>
  m
</button>
```
## Change
```
INSERT: button:nth-of-type(10), button:nth-of-type(11), button:nth-of-type(12), button:nth-of-type(13), button:nth-of-type(14), button:nth-of-type(15), button:nth-of-type(16), button:nth-of-type(17), button:nth-of-type(18)
UPDATE: button:nth-of-type(10)::text " " => "0"
UPDATE: button:nth-of-type(11)::text " " => "1"
UPDATE: button:nth-of-type(12)::text " " => "0"
UPDATE: button:nth-of-type(13)::text " " => "1"
UPDATE: button:nth-of-type(14)::text " " => "0"
UPDATE: button:nth-of-type(15)::text " " => "4"
UPDATE: button:nth-of-type(16)::text " " => "0"
UPDATE: button:nth-of-type(17)::text " " => "3"
UPDATE: button:nth-of-type(18)::text " " => "4"
```

# Update
```js
document.querySelectorAll("button").forEach((button) => button.click());
```
```html
<button>
  3
</button>
<button>
  0
</button>
<button>
  4
</button>
<button>
  1
</button>
<button>
  8
</button>
<button>
  2
</button>
<button>
  7
</button>
<button>
  2
</button>
<button>
  22
</button>
<button>
  2
</button>
<button>
  1
</button>
<button>
  2
</button>
<button>
  1
</button>
<button>
  5
</button>
<button>
  4
</button>
<button>
  4
</button>
<button>
  3
</button>
<button>
  14
</button>
<button
  class="m"
>
  m
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "1" => "3"
UPDATE: button:nth-of-type(3)::text "2" => "4"
UPDATE: button:nth-of-type(5)::text "3" => "8"
UPDATE: button:nth-of-type(7)::text "3" => "7"
UPDATE: button:nth-of-type(9)::text "12" => "22"
UPDATE: button:nth-of-type(10)::text "0" => "2"
UPDATE: button:nth-of-type(12)::text "0" => "2"
UPDATE: button:nth-of-type(14)::text "0" => "5"
UPDATE: button:nth-of-type(16)::text "0" => "4"
UPDATE: button:nth-of-type(18)::text "4" => "14"
```

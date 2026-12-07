# Render
```html
<button
  class="inc"
>
  +
</button>
<span>
  <i>
    0:1
  </i>
</span>
<span>
  <i>
    1:0
  </i>
</span>
<span>
  <i>
    0:0
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    0:1
  </i>
</span>
<span>
  <i>
    1:{"value":0}
  </i>
</span>
<span>
  <i>
    0:1
  </i>
</span>
<span>
  <i>
    1:0
  </i>
</span>
<span>
  <i>
    1:0
  </i>
</span>
<span>
  <i>
    1:0
  </i>
</span>
<span>
  <i>
    0:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
```

# Update
```js
document.querySelector("button.inc").click();
```
```html
<button
  class="inc"
>
  +
</button>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:{"value":1}
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
```
## Change
```
REMOVE: span
REMOVE: span
REMOVE: span
REMOVE: span
REMOVE: span
UPDATE: span:nth-of-type(1) > i::text "0:1" => "1:1"
UPDATE: span:nth-of-type(2) > i::text "1:0" => "1:1"
UPDATE: span:nth-of-type(3) > i::text "0:0" => "1:1"
UPDATE: span:nth-of-type(4) > i::text "1:{\"value\":0}" => "1:{\"value\":1}"
UPDATE: span:nth-of-type(5) > i::text "0:1" => "1:1"
UPDATE: span:nth-of-type(6) > i::text "1:0" => "1:1"
UPDATE: span:nth-of-type(7) > i::text "1:0" => "1:1"
```

# Update
```js
document.querySelector("button.inc").click();
```
```html
<button
  class="inc"
>
  +
</button>
<span>
  <i>
    2:1
  </i>
</span>
<span>
  <i>
    1:2
  </i>
</span>
<span>
  <i>
    2:2
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    2:1
  </i>
</span>
<span>
  <i>
    1:{"value":2}
  </i>
</span>
<span>
  <i>
    2:1
  </i>
</span>
<span>
  <i>
    1:2
  </i>
</span>
<span>
  <i>
    1:2
  </i>
</span>
<span>
  <i>
    1:2
  </i>
</span>
<span>
  <i>
    2:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
```
## Change
```
UPDATE: span:nth-of-type(1) > i::text "1:1" => "2:1"
UPDATE: span:nth-of-type(2) > i::text "1:1" => "1:2"
UPDATE: span:nth-of-type(3) > i::text "1:1" => "2:2"
INSERT: span:nth-of-type(4)
INSERT: span:nth-of-type(4) > i
UPDATE: span:nth-of-type(4) > i::text " " => "1:1"
INSERT: span:nth-of-type(5)
INSERT: span:nth-of-type(5) > i
UPDATE: span:nth-of-type(5) > i::text " " => "2:1"
UPDATE: span:nth-of-type(6) > i::text "1:{\"value\":1}" => "1:{\"value\":2}"
UPDATE: span:nth-of-type(7) > i::text "1:1" => "2:1"
UPDATE: span:nth-of-type(8) > i::text "1:1" => "1:2"
UPDATE: span:nth-of-type(9) > i::text "1:1" => "1:2"
INSERT: span:nth-of-type(10)
INSERT: span:nth-of-type(10) > i
UPDATE: span:nth-of-type(10) > i::text " " => "1:2"
INSERT: span:nth-of-type(11)
INSERT: span:nth-of-type(11) > i
UPDATE: span:nth-of-type(11) > i::text " " => "2:1"
INSERT: span:nth-of-type(12)
INSERT: span:nth-of-type(12) > i
UPDATE: span:nth-of-type(12) > i::text " " => "1:1"
```

# Update
```js
document.querySelector("button.inc").click();
```
```html
<button
  class="inc"
>
  +
</button>
<span>
  <i>
    3:1
  </i>
</span>
<span>
  <i>
    1:3
  </i>
</span>
<span>
  <i>
    3:3
  </i>
</span>
<span>
  <i>
    1:{"value":3}
  </i>
</span>
<span>
  <i>
    3:1
  </i>
</span>
<span>
  <i>
    1:3
  </i>
</span>
<span>
  <i>
    1:3
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
<span>
  <i>
    1:1
  </i>
</span>
```
## Change
```
REMOVE: span
REMOVE: span
REMOVE: span
REMOVE: span
REMOVE: span
UPDATE: span:nth-of-type(1) > i::text "2:1" => "3:1"
UPDATE: span:nth-of-type(2) > i::text "1:2" => "1:3"
UPDATE: span:nth-of-type(3) > i::text "2:2" => "3:3"
UPDATE: span:nth-of-type(4) > i::text "1:{\"value\":2}" => "1:{\"value\":3}"
UPDATE: span:nth-of-type(5) > i::text "2:1" => "3:1"
UPDATE: span:nth-of-type(6) > i::text "1:2" => "1:3"
UPDATE: span:nth-of-type(7) > i::text "1:2" => "1:3"
```

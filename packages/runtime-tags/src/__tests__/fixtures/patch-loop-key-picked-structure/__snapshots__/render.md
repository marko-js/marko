# Render `{"items":[{"id":"a"},{"id":"b"}]}`
```html
<button
  class="add"
>
  +
</button>
<u>
  x
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  x
</button>
<u>
  a
</u>
<b>
  A
</b>
<b>
  A
</b>
<s>
  first
</s>
<button
  class="box"
>
  a
</button>
<u>
  b
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  b
</button>
```

# Update
```js
document.querySelector("button.add").click();
```
```html
<button
  class="add"
>
  +
</button>
<u>
  x
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  x
</button>
<u>
  y
</u>
<u>
  1
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  y1
</button>
<u>
  a
</u>
<b>
  A
</b>
<b>
  A
</b>
<s>
  first
</s>
<button
  class="box"
>
  a
</button>
<u>
  b
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  b
</button>
```
## Change
```
INSERT: u:nth-of-type(2), u:nth-of-type(3), button:nth-of-type(3)
INSERT: i:nth-of-type(3)
INSERT: i:nth-of-type(4)
```

# Update `{"items":[{"id":"b"},{"id":"c"}]}`
```html
<button
  class="add"
>
  +
</button>
<u>
  x
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  x
</button>
<u>
  y
</u>
<u>
  1
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  y1
</button>
<u>
  b
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  b
</button>
<u>
  c
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  c
</button>
```
## Change
```
REMOVE: b
REMOVE: b
REMOVE: button
REMOVE: s
REMOVE: u
INSERT: u:nth-of-type(5)
UPDATE: u:nth-of-type(5)::text " " => "c"
INSERT: i:nth-of-type(7)
INSERT: i:nth-of-type(8)
INSERT: button:nth-of-type(5)
UPDATE: button:nth-of-type(5)::text " " => "c"
```

# Update
```js
const boxes = document.querySelectorAll("button.box");
boxes[boxes.length - 1].click();
```
```html
<button
  class="add"
>
  +
</button>
<u>
  x
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  x
</button>
<u>
  y
</u>
<u>
  1
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  y1
</button>
<u>
  b
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  b
</button>
<u>
  c
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  c+
</button>
```
## Change
```
UPDATE: button:nth-of-type(5)::text "c" => "c+"
```

# Update `{"items":[{"id":"c"},{"id":"a"},{"id":"b"}]}`
```html
<button
  class="add"
>
  +
</button>
<u>
  x
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  x
</button>
<u>
  y
</u>
<u>
  1
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  y1
</button>
<u>
  c
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  c+
</button>
<u>
  a
</u>
<b>
  A
</b>
<b>
  A
</b>
<s>
  first
</s>
<button
  class="box"
>
  a
</button>
<u>
  b
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  b
</button>
```
## Change
```
REMOVE: button
REMOVE: i
REMOVE: i
REMOVE: u
INSERT: u:nth-of-type(4), i:nth-of-type(5), i:nth-of-type(6), button:nth-of-type(4)
INSERT: u:nth-of-type(5)
UPDATE: u:nth-of-type(5)::text " " => "a"
INSERT: b:nth-of-type(1)
INSERT: b:nth-of-type(2)
INSERT: s
INSERT: button:nth-of-type(5)
UPDATE: button:nth-of-type(5)::text " " => "a"
```

# Update
```js
const boxes = document.querySelectorAll("button.box");
boxes[boxes.length - 1].click();
```
```html
<button
  class="add"
>
  +
</button>
<u>
  x
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  x
</button>
<u>
  y
</u>
<u>
  1
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  y1
</button>
<u>
  c
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  c+
</button>
<u>
  a
</u>
<b>
  A
</b>
<b>
  A
</b>
<s>
  first
</s>
<button
  class="box"
>
  a
</button>
<u>
  b
</u>
<i>
  B
</i>
<i>
  B
</i>
<button
  class="box"
>
  b+
</button>
```
## Change
```
UPDATE: button:nth-of-type(6)::text "b" => "b+"
```

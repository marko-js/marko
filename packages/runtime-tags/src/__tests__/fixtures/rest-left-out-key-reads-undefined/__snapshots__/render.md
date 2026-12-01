# Render
```html
<p>
  1 undefined {"b":2}
</p>
<p>
  1 undefined undefined
</p>
<p>
  undefined {"b":2}
</p>
<p>
  2 undefined
</p>
<p>
  2 undefined
</p>
<button
  class="update"
>
  Update
</button>
<button
  class="toggle"
>
  Toggle
</button>
```

# Update
```js
document.querySelector(".update").click();
```
```html
<p>
  3 undefined {"b":4}
</p>
<p>
  3 undefined undefined
</p>
<p>
  undefined {"b":4}
</p>
<p>
  4 undefined
</p>
<p>
  4 undefined
</p>
<button
  class="update"
>
  Update
</button>
<button
  class="toggle"
>
  Toggle
</button>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@0 "1" => "3"
UPDATE: p:nth-of-type(1)::text@12 "{\"b\":2}" => "{\"b\":4}"
UPDATE: p:nth-of-type(2)::text@0 "1" => "3"
UPDATE: p:nth-of-type(3)::text@10 "{\"b\":2}" => "{\"b\":4}"
UPDATE: p:nth-of-type(4)::text@0 "2" => "4"
UPDATE: p:nth-of-type(5)::text@0 "2" => "4"
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<p>
  3 undefined {"b":4}
</p>
<p>
  3 undefined undefined
</p>
<p>
  undefined {"b":4}
</p>
<p>
  4 undefined
</p>
<button
  class="update"
>
  Update
</button>
<button
  class="toggle"
>
  Toggle
</button>
```
## Change
```
REMOVE: p
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<p>
  3 undefined {"b":4}
</p>
<p>
  3 undefined undefined
</p>
<p>
  undefined {"b":4}
</p>
<p>
  4 undefined
</p>
<p>
  4 undefined
</p>
<button
  class="update"
>
  Update
</button>
<button
  class="toggle"
>
  Toggle
</button>
```
## Change
```
INSERT: p:nth-of-type(4)
UPDATE: p:nth-of-type(4)::text@0 "" => "4"
UPDATE: p:nth-of-type(4)::text@2 "" => "undefined"
```

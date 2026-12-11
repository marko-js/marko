# Render `{"show":false,"label":"a","promise":{},"inner":{},"deep":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle-p"
>
  settle p
</button>
<button
  class="settle-q"
>
  settle q
</button>
```

# Update
```js
document.querySelector("button.open").click();
```

# Update `{"show":true,"label":"first","promise":{},"inner":{},"deep":{}}`

# Update `{"show":true,"label":"second","promise":{"value":"SECRET_2"},"inner":{},"deep":{}}`

# Update
```js
document.querySelector("button.settle-p").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle-p"
>
  settle p
</button>
<button
  class="settle-q"
>
  settle q
</button>
<p>
  first:P
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "first"
UPDATE: p::text@6 "" => "P"
```

# Update `{"show":true,"label":"second","promise":{"value":"SECRET_2"},"inner":{},"deep":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle-p"
>
  settle p
</button>
<button
  class="settle-q"
>
  settle q
</button>
<p>
  second:P
</p>
```
## Change
```
UPDATE: p::text@0 "first" => "second"
```

# Update
```js
document.querySelector("button.settle-q").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle-p"
>
  settle p
</button>
<button
  class="settle-q"
>
  settle q
</button>
<p>
  second:P
</p>
<b>
  second:Q
</b>
<i>
  d
</i>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "second"
UPDATE: b::text@7 "" => "Q"
INSERT: i
UPDATE: i::text " " => "d"
```

# Update showsTheSecond

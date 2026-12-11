# Render `{"show":false,"label":"a","promise":{}}`
```html
<button
  class="q"
>
  q
</button>
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"label":"b","promise":{"value":"SECRET_server"}}`
```html
<button
  class="q"
>
  q
</button>
<button
  class="swap"
>
  swap
</button>
<p>
  b:q0
</p>
<i>
  a
</i>
```
## Change
```
INSERT: p, i
UPDATE: p::text " " => "b:q0"
UPDATE: i::text " " => "a"
```

# Update
```js
document.querySelector("button.q").click();
```
```html
<button
  class="q"
>
  q
</button>
<button
  class="swap"
>
  swap
</button>
<p>
  b:q1
</p>
<i>
  a
</i>
```
## Change
```
UPDATE: p::text "b:q0" => "b:q1"
```

# Update
```js
document.querySelector("button.swap").click();
```
```html
<button
  class="q"
>
  q
</button>
<button
  class="swap"
>
  swap
</button>
<p>
  b:q1
</p>
<i>
  swapped
</i>
```
## Change
```
UPDATE: i::text "a" => "swapped"
```

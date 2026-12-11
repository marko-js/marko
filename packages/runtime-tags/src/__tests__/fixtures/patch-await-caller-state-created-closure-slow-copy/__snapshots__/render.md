# Render `{"show":false,"promise":{}}`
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

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`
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
<span>
  q0:a
</span>
```
## Change
```
INSERT: span
UPDATE: span::text@0 "" => "q0"
UPDATE: span::text@3 "" => "a"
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
<span>
  q1:a
</span>
```
## Change
```
UPDATE: span::text@0 "q0" => "q1"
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
<span>
  q1:swapped
</span>
```
## Change
```
UPDATE: span::text@3 "a" => "swapped"
```

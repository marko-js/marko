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
  class="hide"
>
  hide
</button>
<em>
  static
</em>
<p>
  a
</p>
```
## Change
```
INSERT: .hide, p
INSERT: em
UPDATE: p::text " " => "a"
```

# Update
```js
document.querySelector("button.hide").click();
```
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="hide"
>
  hide
</button>
<p>
  a
</p>
```
## Change
```
REMOVE: em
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
  class="hide"
>
  hide
</button>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```

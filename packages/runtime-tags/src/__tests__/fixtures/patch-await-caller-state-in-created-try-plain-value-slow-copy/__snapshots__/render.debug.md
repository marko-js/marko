# Render `{"show":false,"label":"a","promise":"a"}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"label":"b","promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<em>
  loading
</em>
```
## Change
```
INSERT: b
REMOVE: b
INSERT: em
```

# Update placeholderShows

# Update `{"show":true,"label":"b","promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<b>
  b
</b>
<p>
  static:a
</p>
```
## Change
```
REMOVE: em
INSERT: b, p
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
<b>
  b
</b>
<p>
  static:swapped
</p>
```
## Change
```
UPDATE: p::text@7 "a" => "swapped"
```

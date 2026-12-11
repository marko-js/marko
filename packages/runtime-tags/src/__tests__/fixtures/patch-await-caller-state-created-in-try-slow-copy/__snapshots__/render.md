# Render `{"show":false,"label":"a","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
<b>
  a
</b>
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
REMOVE: b
INSERT: em
UPDATE: #document-fragment > b::text "a" => "b"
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

# Update `{"show":false,"label":"c","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
<b>
  c
</b>
```
## Change
```
REMOVE: p
UPDATE: b::text "b" => "c"
```

# Update `{"show":true,"label":"d","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
<b>
  d
</b>
<p>
  static:a
</p>
```
## Change
```
UPDATE: b::text "c" => "d"
INSERT: p
UPDATE: p::text@0 "" => "static"
UPDATE: p::text@7 "" => "a"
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
  d
</b>
<p>
  static:swapped
</p>
```
## Change
```
UPDATE: p::text@7 "a" => "swapped"
```

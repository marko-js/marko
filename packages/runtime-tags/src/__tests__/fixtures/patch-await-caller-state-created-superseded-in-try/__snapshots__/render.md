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

# Update supersede

# Update `{"show":true,"label":"b","promise":{"value":"SECRET_server"}}`

# Update placeholderShows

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
REMOVE: em
INSERT: b
```

# Update contentShows

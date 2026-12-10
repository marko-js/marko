# Render `{"label":"a","b":"a","outer":{"value":1}}`
```html
<button
  class="s"
>
  s
</button>
<button
  class="o"
>
  o
</button>
loading
<button
  class="o"
>
  o
</button>
loading
```

# Update `{"label":"b","b":"b","outer":{"value":1}}`

# Update
```html
<button
  class="s"
>
  s
</button>
<button
  class="o"
>
  o
</button>
<span>
  s
</span>
<button
  class="o"
>
  o
</button>
<span>
  b
</span>
```
## Change
```
REMOVE: ::text("loading")
REMOVE: ::text("loading")
INSERT: span:nth-of-type(1)
INSERT: span:nth-of-type(1)::text("s")
INSERT: span:nth-of-type(2)
INSERT: span:nth-of-type(2)::text("b")
UPDATE: span:nth-of-type(2)::text "a" => "b"
```

# Update assertText

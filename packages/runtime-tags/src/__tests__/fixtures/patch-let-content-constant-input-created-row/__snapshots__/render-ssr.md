# Render `{"label":"a","rows":[{"id":1}]}`
```html
<button>
  clear
</button>
<span>
  new
</span>
<em>
  a
</em>
<span>
  new
</span>
<em>
  a
</em>
```

# Update check

# Update `{"label":"b","rows":[{"id":1},{"id":2}]}`
```html
<button>
  clear
</button>
<span>
  new
</span>
<em>
  b
</em>
<span>
  new
</span>
<em>
  b
</em>
<button>
  clear
</button>
<span>
  new
</span>
<em>
  b
</em>
<span>
  new
</span>
<em>
  b
</em>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "a" => "b"
UPDATE: em:nth-of-type(2)::text "a" => "b"
INSERT: button:nth-of-type(2)
INSERT: span:nth-of-type(3), em:nth-of-type(3)
UPDATE: em:nth-of-type(3)::text " " => "b"
INSERT: span:nth-of-type(4), em:nth-of-type(4)
UPDATE: em:nth-of-type(4)::text " " => "b"
```

# Update check

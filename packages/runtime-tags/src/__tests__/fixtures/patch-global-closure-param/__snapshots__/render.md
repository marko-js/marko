# Render `{"v":"a","$global":{"flag":"1","mark":"x","serializedGlobals":["flag","mark"]}}`
```html
<div>
  <p
    data-z="a1x"
  />
</div>
<button>
  0
</button>
```

# Update `{"v":"a","$global":{"flag":"1","mark":"y","serializedGlobals":["flag","mark"]}}`
```html
<div>
  <p
    data-z="a1y"
  />
</div>
<button>
  0
</button>
```
## Change
```
UPDATE: div > p[data-z] "a1x" => "a1y"
```

# Update assertDataZ

# Update `{"v":"b","$global":{"flag":"2","mark":"y","serializedGlobals":["flag","mark"]}}`
```html
<div>
  <p
    data-z="b2y"
  />
</div>
<button>
  0
</button>
```
## Change
```
UPDATE: div > p[data-z] "a1y" => "b2y"
```

# Update assertDataZ

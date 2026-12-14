# Render `{"show":true,"label":"a","$global":{"x":1,"serializedGlobals":["x"]}}`
```html
<i />
<em>
  1
</em>
<s>
  a
</s>
<div>
  <em>
    1
  </em>
</div>
<header>
  <em>
    1
  </em>
</header>
```

# Update `{"show":true,"label":"b","$global":{"x":2,"serializedGlobals":["x"]}}`
```html
<i />
<em>
  2
</em>
<s>
  b
</s>
<div>
  <em>
    2
  </em>
</div>
<header>
  <em>
    2
  </em>
</header>
```
## Change
```
UPDATE: em::text "1" => "2"
UPDATE: s::text "a" => "b"
UPDATE: div > em::text "1" => "2"
UPDATE: header > em::text "1" => "2"
```

# Update `{"show":false,"label":"c","$global":{"x":3,"serializedGlobals":["x"]}}`
## Change
```
REMOVE: div
REMOVE: em
REMOVE: header
REMOVE: i
REMOVE: s
```

# Update `{"show":true,"label":"d","$global":{"x":4,"serializedGlobals":["x"]}}`
```html
<i />
<em>
  4
</em>
<s>
  d
</s>
<div>
  <em>
    4
  </em>
</div>
<header>
  <em>
    4
  </em>
</header>
```
## Change
```
INSERT: i, em, s, div, header
```

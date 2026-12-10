# Render `{"show":false,"label":"l0","start":0,"$global":{"cspNonce":"doc"}}`
```html
<h1>
  l0
</h1>
```

# Update `{"show":true,"label":"l1","start":1,"$global":{"cspNonce":"SECRET_patch1"}}`
```html
<h1>
  l1
</h1>
<p
  class="c x"
>
  l1
</p>
```
## Change
```
UPDATE: h1::text "l0" => "l1"
INSERT: style, .c.x
```

# Update createdNonces

# Update `{"show":true,"label":"l2","start":2,"$global":{"cspNonce":"SECRET_patch2"}}`
```html
<h1>
  l2
</h1>
<p
  class="c x"
>
  l2
</p>
```
## Change
```
UPDATE: h1::text "l1" => "l2"
UPDATE: .c.x::text "l1" => "l2"
```

# Update createdNonces

# Update `{"show":false,"label":"l3","start":3,"$global":{"cspNonce":"SECRET_patch3"}}`
```html
<h1>
  l3
</h1>
```
## Change
```
REMOVE: p
REMOVE: style
UPDATE: h1::text "l2" => "l3"
```

# Update `{"show":true,"label":"l4","start":4,"$global":{"cspNonce":"SECRET_patch4"}}`
```html
<h1>
  l4
</h1>
<p
  class="c x"
>
  l4
</p>
```
## Change
```
UPDATE: h1::text "l3" => "l4"
INSERT: style, .c.x
```

# Update createdNonces

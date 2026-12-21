# Render `{"color":"red} :root { display: none } </style><script>alert(1)</script>"}`
```html
<div
  class="box"
>
  Hi
</div>
```

# Update `{"color":"red/* ("}`
```html
<div
  class="box"
>
  Hi
</div>
```
## Change
```
UPDATE: .sM_1::text ".sM_1~*{--M_a:red\\} :root \\7B  display: none \\} \\3C /style\\>\\3C script\\>alert(1)\\3C /script\\>;}" => ".sM_1~*{--M_a:red\\/* ();}"
```

# Update `{"color":"red; background: blue"}`
```html
<div
  class="box"
>
  Hi
</div>
```
## Change
```
UPDATE: .sM_1::text ".sM_1~*{--M_a:red\\/* ();}" => ".sM_1~*{--M_a:red\\3B  background: blue;}"
```

# Update `{"color":"green\\"}`
```html
<div
  class="box"
>
  Hi
</div>
```
## Change
```
UPDATE: .sM_1::text ".sM_1~*{--M_a:red\\3B  background: blue;}" => ".sM_1~*{--M_a:green\\\\;}"
```

# Update `{"color":"green"}`
```html
<div
  class="box"
>
  Hi
</div>
```
## Change
```
UPDATE: .sM_1::text ".sM_1~*{--M_a:green\\\\;}" => ".sM_1~*{--M_a:green;}"
```

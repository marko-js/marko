# Render `{"color":"red} :root { display: none } </style><script>alert(1)</script>"}`
```html
<div
  class="box"
>
  Hi
</div>
```

# Update assertShellRule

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
UPDATE: .sM_1::text ".sM_1~*{--M_a0:red\\} :root \\7B  display: none \\} \\3C /style\\>\\3C script\\>alert(1)\\3C /script\\>;}" => ".sM_1~*{--M_a0:red\\/* ();}"
```

# Update assertShellRule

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
UPDATE: .sM_1::text ".sM_1~*{--M_a0:red\\/* ();}" => ".sM_1~*{--M_a0:red\\3B  background: blue;}"
```

# Update assertShellRule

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
UPDATE: .sM_1::text ".sM_1~*{--M_a0:red\\3B  background: blue;}" => ".sM_1~*{--M_a0:green\\\\;}"
```

# Update assertShellRule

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
UPDATE: .sM_1::text ".sM_1~*{--M_a0:green\\\\;}" => ".sM_1~*{--M_a0:green;}"
```

# Update assertShellRule

# Render
```html
<button
  class="inc"
>
  +
</button>
```

# Update
```js
document.querySelector("button.inc").click();
```

# Update
```js
document.querySelector("button.inc").click();
```

# Update
```html
<button
  class="inc"
>
  +
</button>
<p>
  t2
</p>
<p>
  t
</p>
<p>
  t
</p>
<p>
  t2
</p>
<p>
  t2
</p>
<p>
  false
</p>
<p>
  t
</p>
<p>
  false
</p>
```
## Change
```
INSERT: p:nth-of-type(1)
UPDATE: p:nth-of-type(1)::text " " => "t2"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text " " => "t"
INSERT: p:nth-of-type(3)
UPDATE: p:nth-of-type(3)::text " " => "t"
INSERT: p:nth-of-type(4)
UPDATE: p:nth-of-type(4)::text " " => "t2"
INSERT: p:nth-of-type(5)
UPDATE: p:nth-of-type(5)::text " " => "t2"
INSERT: p:nth-of-type(6)
UPDATE: p:nth-of-type(6)::text " " => "false"
INSERT: p:nth-of-type(7)
UPDATE: p:nth-of-type(7)::text " " => "t"
INSERT: p:nth-of-type(8)
UPDATE: p:nth-of-type(8)::text " " => "false"
```

# Update
```html
<button
  class="inc"
>
  +
</button>
<em>
  s1
</em>
<em>
  s2
</em>
<em>
  s3
</em>
<em>
  s4
</em>
<em>
  m1
</em>
<em>
  m2
</em>
<em>
  m1
</em>
<em>
  m2
</em>
```
## Change
```
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
INSERT: em:nth-of-type(1)
INSERT: em:nth-of-type(2)
INSERT: em:nth-of-type(3)
INSERT: em:nth-of-type(4)
INSERT: em:nth-of-type(5)
INSERT: em:nth-of-type(6)
INSERT: em:nth-of-type(7)
INSERT: em:nth-of-type(8)
```

# Update
```js
document.querySelector("button.inc").click();
```

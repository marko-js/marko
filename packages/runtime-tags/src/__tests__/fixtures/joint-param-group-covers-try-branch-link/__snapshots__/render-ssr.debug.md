# Render
```html
<button
  class="inc"
>
  +
</button>
<p>
  t0
</p>
<p>
  t
</p>
<p>
  t
</p>
<p>
  t0
</p>
<p>
  t0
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

# Update
```js
document.querySelector("button.inc").click();
```
```html
<button
  class="inc"
>
  +
</button>
<p>
  t1
</p>
<p>
  t
</p>
<p>
  t
</p>
<p>
  t1
</p>
<p>
  t1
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
UPDATE: p:nth-of-type(1)::text "t0" => "t1"
UPDATE: p:nth-of-type(4)::text "t0" => "t1"
UPDATE: p:nth-of-type(5)::text "t0" => "t1"
```

# Update
```js
document.querySelector("button.inc").click();
```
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
UPDATE: p:nth-of-type(1)::text "t1" => "t2"
UPDATE: p:nth-of-type(4)::text "t1" => "t2"
UPDATE: p:nth-of-type(5)::text "t1" => "t2"
```

# Update
```js
document.querySelector("button.inc").click();
```
```html
<button
  class="inc"
>
  +
</button>
<p>
  t3
</p>
<p>
  t
</p>
<p>
  t
</p>
<p>
  t3
</p>
<p>
  t3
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
UPDATE: p:nth-of-type(1)::text "t2" => "t3"
UPDATE: p:nth-of-type(4)::text "t2" => "t3"
UPDATE: p:nth-of-type(5)::text "t2" => "t3"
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
INSERT: em:nth-of-type(1)::text("s1")
INSERT: em:nth-of-type(2)
INSERT: em:nth-of-type(2)::text("s2")
INSERT: em:nth-of-type(3)
INSERT: em:nth-of-type(3)::text("s3")
INSERT: em:nth-of-type(4)
INSERT: em:nth-of-type(4)::text("s4")
INSERT: em:nth-of-type(5)
INSERT: em:nth-of-type(5)::text("m1")
INSERT: em:nth-of-type(6)
INSERT: em:nth-of-type(6)::text("m2")
INSERT: em:nth-of-type(7)
INSERT: em:nth-of-type(7)::text("m1")
INSERT: em:nth-of-type(8)
INSERT: em:nth-of-type(8)::text("m2")
```

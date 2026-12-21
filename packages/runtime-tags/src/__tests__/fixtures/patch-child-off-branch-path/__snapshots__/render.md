# Render `{"label":"a","slow":{"value":"s1"},"failing":{},"other":{},"$global":{"brand":"acme","serializedGlobals":["brand"]}}`
```html
<button>
  0
</button>
<p>
  acme!
</p>
<p>
  0 a
</p>
<p>
  fixed
</p>
```

# Update
```js
document.querySelector("button").click();
```

# Update
```html
<button>
  0
</button>
<p>
  acme!
</p>
<p>
  0 a
</p>
<p>
  fixed
</p>
<p>
  fixed
</p>
<b>
  o1
</b>
```
## Change
```
INSERT: p:nth-of-type(4), b
INSERT: p:nth-of-type(4)::text("fixed")
INSERT: b::text("o1")
```

# Update
```html
<button>
  0
</button>
<em>
  s1
</em>
<em>
  s1
</em>
<p>
  fixed
</p>
<b>
  o1
</b>
```
## Change
```
REMOVE: p
REMOVE: p
REMOVE: p
INSERT: em:nth-of-type(1)
INSERT: em:nth-of-type(1)::text("s1")
INSERT: em:nth-of-type(2)
INSERT: em:nth-of-type(2)::text("s1")
```

# Update `{"label":"b","slow":{"value":"s2"},"failing":{},"other":"o2","$global":{"brand":"bmce","serializedGlobals":["brand"]}}`
```html
<button>
  0
</button>
<em>
  s2
</em>
<em>
  s2
</em>
<p>
  fixed
</p>
<b>
  o2
</b>
```
## Change
```
INSERT: p
INSERT: p, p
REMOVE: b
REMOVE: em
REMOVE: em
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
INSERT: em:nth-of-type(1)
INSERT: em:nth-of-type(2)
INSERT: p
INSERT: b
UPDATE: p::text " " => "0 b"
UPDATE: p::text " " => "bmce!"
UPDATE: p::text " " => "fixed"
```

# Update `{"label":"c","slow":{},"failing":{},"other":{},"$global":{"brand":"cmce","serializedGlobals":["brand"]}}`
```html
<button>
  0
</button>
<em>
  s3
</em>
<em>
  s3
</em>
<p>
  fixed
</p>
<b>
  o3
</b>
```
## Change
```
REMOVE: b
REMOVE: p
UPDATE: em:nth-of-type(1)::text "s2" => "s3"
UPDATE: em:nth-of-type(2)::text "s2" => "s3"
INSERT: p
INSERT: b
```

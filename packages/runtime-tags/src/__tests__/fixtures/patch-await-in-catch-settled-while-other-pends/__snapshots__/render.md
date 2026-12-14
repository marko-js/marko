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

# Update `{"label":"b","slow":{"value":"s2"},"failing":{},"other":{},"$global":{"brand":"bmce","serializedGlobals":["brand"]}}`
```html
<button>
  0
</button>
<p>
  bmce!
</p>
<p>
  0 b
</p>
<p>
  fixed
</p>
<p>
  fixed
</p>
<b>
  o2
</b>
```
## Change
```
REMOVE: b
REMOVE: em
REMOVE: em
REMOVE: p
INSERT: p:nth-of-type(1), p:nth-of-type(2)
UPDATE: p:nth-of-type(1)::text " " => "bmce!"
UPDATE: p:nth-of-type(2)::text " " => "0 b"
INSERT: p:nth-of-type(3)
UPDATE: p:nth-of-type(3)::text " " => "fixed"
INSERT: p:nth-of-type(4)
INSERT: b
```

# Update
```js
return new Promise((resolve) =>
  document.defaultView.requestAnimationFrame(resolve),
);
```

# Update `{"label":"b","slow":{"value":"s2"},"failing":{},"other":{},"$global":{"brand":"bmce","serializedGlobals":["brand"]}}`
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
REMOVE: p
REMOVE: p
REMOVE: p
INSERT: em:nth-of-type(1)
INSERT: em:nth-of-type(2)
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

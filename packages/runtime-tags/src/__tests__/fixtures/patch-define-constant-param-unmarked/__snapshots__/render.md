# Render `{"x":1}`
```html
<div>
  <i>
    x
  </i>
</div>
<p>
  <i>
    x
  </i>
  <b />
  &lt;i&gt;x&lt;/i&gt;
</p>
<section
  title="<i>x</i>"
/>
<button>
  t
</button>
<p>
  1
</p>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  t
</button>
<p>
  1
</p>
```
## Change
```
REMOVE: div
REMOVE: p
REMOVE: section
```

# Update `{"x":2}`
```html
<button>
  t
</button>
<p>
  2
</p>
```
## Change
```
UPDATE: p::text "1" => "2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  <i>
    x
  </i>
</div>
<p>
  <i>
    x
  </i>
  <b />
  &lt;i&gt;x&lt;/i&gt;
</p>
<section
  title="<i>x</i>"
/>
<button>
  t
</button>
<p>
  2
</p>
```
## Change
```
INSERT: div, p:nth-of-type(1), section
REMOVE: div::text(" ")
INSERT: div > i
REMOVE: p:nth-of-type(1)::text(" ")
INSERT: p:nth-of-type(1) > i
UPDATE: p:nth-of-type(1)::text " " => "<i>x</i>"
UPDATE: section[title] null => "<i>x</i>"
```

# Update `{"x":3}`
```html
<div>
  <i>
    x
  </i>
</div>
<p>
  <i>
    x
  </i>
  <b />
  &lt;i&gt;x&lt;/i&gt;
</p>
<section
  title="<i>x</i>"
/>
<button>
  t
</button>
<p>
  3
</p>
```
## Change
```
UPDATE: p:nth-of-type(2)::text "2" => "3"
```

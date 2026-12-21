# Render
```html
<button>
  +
</button>
<p>
  k!1
</p>
<strong>
  k!?1
</strong>
<small>
  k!1
</small>
<b>
  blue1
</b>
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  +
</button>
<p>
  k!2
</p>
<em>
  true!
</em>
<strong>
  k!?2
</strong>
<small>
  k!2
</small>
<b>
  blue2
</b>
```
## Change
```
UPDATE: p::text "k!1" => "k!2"
INSERT: em
UPDATE: em::text " " => "true!"
UPDATE: strong::text "k!?1" => "k!?2"
UPDATE: small::text "k!1" => "k!2"
UPDATE: b::text "blue1" => "blue2"
```

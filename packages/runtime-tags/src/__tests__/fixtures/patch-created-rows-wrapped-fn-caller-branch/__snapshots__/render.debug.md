# Render `{"show":false,"items":[1,2]}`
```html
<button
  class="l"
>
  l
</button>
<button
  class="o"
>
  o
</button>
```

# Update `{"show":true,"items":[1,2]}`
```html
<em>
  A1M
</em>
<em>
  A2M
</em>
<b>
  a
</b>
<button
  class="toggle"
>
  toggle
</button>
<button
  class="l"
>
  l
</button>
<button
  class="o"
>
  o
</button>
```
## Change
```
INSERT: em:nth-of-type(1)
UPDATE: em:nth-of-type(1)::text " " => "A1M"
INSERT: em:nth-of-type(2)
UPDATE: em:nth-of-type(2)::text " " => "A2M"
INSERT: b, .toggle
UPDATE: b::text " " => "a"
```

# Update
```js
(d.querySelectorAll(sel)[i]).click();
```
```html
<em>
  A!1
</em>
<em>
  A!2
</em>
<b>
  a!
</b>
<button
  class="toggle"
>
  toggle
</button>
<button
  class="l"
>
  l
</button>
<button
  class="o"
>
  o
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "A1M" => "A!1"
UPDATE: em:nth-of-type(2)::text "A2M" => "A!2"
UPDATE: b::text "a" => "a!"
```

# Update
```js
(d.querySelectorAll(sel)[i]).click();
```
```html
<b>
  a!
</b>
<button
  class="toggle"
>
  toggle
</button>
<button
  class="l"
>
  l
</button>
<button
  class="o"
>
  o
</button>
```
## Change
```
REMOVE: em
REMOVE: em
```

# Update
```js
(d.querySelectorAll(sel)[i]).click();
```
```html
<em>
  A!1
</em>
<em>
  A!2
</em>
<b>
  a!
</b>
<button
  class="toggle"
>
  toggle
</button>
<button
  class="l"
>
  l
</button>
<button
  class="o"
>
  o
</button>
```
## Change
```
INSERT: em:nth-of-type(1)
UPDATE: em:nth-of-type(1)::text " " => "A!1"
INSERT: em:nth-of-type(2)
UPDATE: em:nth-of-type(2)::text " " => "A!2"
```

# Update `{"show":true,"items":[1,2]}`

# Update
```js
(d.querySelectorAll(sel)[i]).click();
```
```html
<em>
  A!1
</em>
<em>
  A!2
</em>
<button
  class="toggle"
>
  toggle
</button>
<button
  class="l"
>
  l
</button>
<button
  class="o"
>
  o
</button>
```
## Change
```
REMOVE: b
```

# Render `{"a":"x","b":"p","fail":false}`
```html
<p>
  ok
</p>
<p>
  ok
</p>
<button
  class="n"
>
  +
</button>
```

# Update `{"a":"y","b":"q","fail":true}`
```html
<em>
  yk
</em>
<em>
  yq
</em>
<button
  class="n"
>
  +
</button>
```
## Change
```
REMOVE: p
REMOVE: p
INSERT: em:nth-of-type(1)
UPDATE: em:nth-of-type(1)::text " " => "yk"
INSERT: em:nth-of-type(2)
```

# Update
```js
container.querySelector("button.n").click();
```
```html
<em>
  ykk
</em>
<em>
  yq
</em>
<button
  class="n"
>
  +
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "yk" => "ykk"
```

# Update `{"a":"z","b":"r","fail":true}`
```html
<em>
  zkk
</em>
<em>
  zr
</em>
<button
  class="n"
>
  +
</button>
```
## Change
```
REMOVE: em
REMOVE: em
INSERT: em:nth-of-type(1)
UPDATE: em:nth-of-type(1)::text " " => "zkk"
INSERT: em:nth-of-type(2)
```

# Update `{"a":"w","b":"s","fail":false}`
```html
<p>
  ok
</p>
<p>
  ok
</p>
<button
  class="n"
>
  +
</button>
```
## Change
```
REMOVE: em
REMOVE: em
INSERT: p:nth-of-type(1)
UPDATE: p:nth-of-type(1)::text " " => "ok"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text " " => "ok"
```

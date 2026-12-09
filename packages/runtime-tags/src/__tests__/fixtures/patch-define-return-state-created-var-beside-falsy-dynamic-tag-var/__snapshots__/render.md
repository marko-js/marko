# Render `{"show":false,"tag":"div"}`
```html
<button
  class="n"
>
  1:0
</button>
```

# Update `{"show":true}`
```html
<p>
  1
</p>
<button
  class="c"
>
  c
</button>
<button
  class="n"
>
  1:0
</button>
```
## Change
```
INSERT: p, .c
UPDATE: p::text " " => "1"
```

# Update
```js
document.querySelector(".c").click();
```
```html
<p>
  1
</p>
<button
  class="c"
>
  c
</button>
<button
  class="n"
>
  1:-1
</button>
```
## Change
```
UPDATE: .n::text@2 "0" => "-1"
```

# Update
```js
document.querySelector(".n").click();
```
```html
<p>
  2
</p>
<button
  class="c"
>
  c
</button>
<button
  class="n"
>
  2:-1
</button>
```
## Change
```
UPDATE: p::text "1" => "2"
UPDATE: .n::text@0 "1" => "2"
```

# Update `{"show":true,"tag":"span"}`
```html
<span />
<p>
  2
</p>
<button
  class="c"
>
  c
</button>
<button
  class="n"
>
  2:-1
</button>
```
## Change
```
INSERT: span
```

# Update
```js
document.querySelector(".c").click();
```
```html
<span />
<p>
  2
</p>
<button
  class="c"
>
  c
</button>
<button
  class="n"
>
  2:0
</button>
```
## Change
```
UPDATE: .n::text@2 "-1" => "0"
```

# Update `{"show":false}`
```html
<button
  class="n"
>
  2:0
</button>
```
## Change
```
REMOVE: button
REMOVE: p
REMOVE: span
```

# Update `{"show":true}`
```html
<p>
  2
</p>
<button
  class="c"
>
  c
</button>
<button
  class="n"
>
  2:0
</button>
```
## Change
```
INSERT: p, .c
UPDATE: p::text " " => "2"
```

# Update
```js
document.querySelector(".c").click();
```
```html
<p>
  2
</p>
<button
  class="c"
>
  c
</button>
<button
  class="n"
>
  2:-1
</button>
```
## Change
```
UPDATE: .n::text@2 "0" => "-1"
```

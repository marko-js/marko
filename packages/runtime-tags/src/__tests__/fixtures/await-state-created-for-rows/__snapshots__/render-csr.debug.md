# Render `{"items":["a"]}`
```html
<button
  class="open"
>
  inc
</button>
```

# Update
```js
document.querySelector("button.open").click();
```
```html
<button
  class="open"
>
  inc
</button>
<p>
  a:1
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "a"
UPDATE: p::text@2 "" => "1"
```

# Update `{"items":["a","b"]}`

# Update
```html
<button
  class="open"
>
  inc
</button>
<p>
  a:1
</p>
<p>
  b:1
</p>
```
## Change
```
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text@0 "" => "b"
UPDATE: p:nth-of-type(2)::text@2 "" => "1"
```

# Update
```js
document.querySelector("button.open").click();
```
```html
<button
  class="open"
>
  inc
</button>
<p>
  a:2
</p>
<p>
  b:2
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@2 "1" => "2"
UPDATE: p:nth-of-type(2)::text@2 "1" => "2"
```

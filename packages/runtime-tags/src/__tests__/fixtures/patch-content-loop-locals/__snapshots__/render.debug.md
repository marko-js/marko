# Render `{"labels":["a","b"],"show":false}`
```html
<em>
  a0
</em>
<em>
  b0
</em>
<button>
  0
</button>
```

# Update `{"labels":["a","b","c"],"show":true}`
```html
<em>
  a0
</em>
<b>
  a!
</b>
<em>
  b0
</em>
<b>
  b!
</b>
<em>
  c0
</em>
<b>
  c!
</b>
<button>
  0
</button>
```
## Change
```
INSERT: b:nth-of-type(1)
INSERT: b:nth-of-type(2)
INSERT: em:nth-of-type(3)
UPDATE: em:nth-of-type(3)::text " " => "c0"
INSERT: b:nth-of-type(3)
```

# Update
```js
document.querySelector("button").click();
```
```html
<em>
  a1
</em>
<b>
  a!
</b>
<em>
  b1
</em>
<b>
  b!
</b>
<em>
  c1
</em>
<b>
  c!
</b>
<button>
  1
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "a0" => "a1"
UPDATE: em:nth-of-type(2)::text "b0" => "b1"
UPDATE: em:nth-of-type(3)::text "c0" => "c1"
UPDATE: button::text "0" => "1"
```

# Update `{"labels":["c"],"show":false}`
```html
<em>
  c1
</em>
<button>
  1
</button>
```
## Change
```
REMOVE: b
REMOVE: b
REMOVE: b
REMOVE: em
REMOVE: em
UPDATE: em::text "a1" => "c1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<em>
  c2
</em>
<button>
  2
</button>
```
## Change
```
UPDATE: em::text "c1" => "c2"
UPDATE: button::text "1" => "2"
```

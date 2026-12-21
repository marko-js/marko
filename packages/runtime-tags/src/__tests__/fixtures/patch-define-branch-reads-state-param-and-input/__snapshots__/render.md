# Render `{"show":true,"n":3,"items":[{"id":"a"}]}`
```html
<span>
  3
</span>
<em>
  3a
</em>
<button>
  0
</button>
```

# Update `{"show":true,"n":4,"items":[{"id":"a"}]}`
```html
<span>
  4
</span>
<em>
  4a
</em>
<button>
  0
</button>
```
## Change
```
UPDATE: span::text "3" => "4"
UPDATE: em::text "3a" => "4a"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  5
</span>
<em>
  5a
</em>
<button>
  1
</button>
```
## Change
```
UPDATE: span::text "4" => "5"
UPDATE: em::text "4a" => "5a"
UPDATE: button::text "0" => "1"
```

# Update `{"show":false,"n":3,"items":[]}`
```html
<button>
  1
</button>
```
## Change
```
REMOVE: em
REMOVE: span
```

# Update `{"show":true,"n":2,"items":[{"id":"a"}]}`
```html
<span>
  3
</span>
<em>
  3a
</em>
<button>
  1
</button>
```
## Change
```
INSERT: span
UPDATE: span::text " " => "3"
INSERT: em
UPDATE: em::text " " => "3a"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  4
</span>
<em>
  4a
</em>
<button>
  2
</button>
```
## Change
```
UPDATE: span::text "3" => "4"
UPDATE: em::text "3a" => "4a"
UPDATE: button::text "1" => "2"
```

# Update `{"show":true,"n":5,"items":[{"id":"a"},{"id":"b"}]}`
```html
<span>
  7
</span>
<em>
  7a
</em>
<em>
  7b
</em>
<button>
  2
</button>
```
## Change
```
UPDATE: span::text "4" => "7"
UPDATE: em:nth-of-type(1)::text "4a" => "7a"
INSERT: em:nth-of-type(2)
UPDATE: em:nth-of-type(2)::text " " => "7b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  8
</span>
<em>
  8a
</em>
<em>
  8b
</em>
<button>
  3
</button>
```
## Change
```
UPDATE: span::text "7" => "8"
UPDATE: em:nth-of-type(1)::text "7a" => "8a"
UPDATE: em:nth-of-type(2)::text "7b" => "8b"
UPDATE: button::text "2" => "3"
```

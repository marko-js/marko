# Render `{"items":["a"]}`
```html
<span>
  a:1
</span>
<button>
  1
</button>
```

# Update `{"items":["a","b"]}`
```html
<span>
  a:1
</span>
<span>
  b:1
</span>
<button>
  1
</button>
```
## Change
```
INSERT: span:nth-of-type(2)
UPDATE: span:nth-of-type(2)::text@0 "" => "b"
UPDATE: span:nth-of-type(2)::text@2 "" => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  a:2
</span>
<span>
  b:2
</span>
<button>
  2
</button>
```
## Change
```
UPDATE: span:nth-of-type(1)::text@2 "1" => "2"
UPDATE: span:nth-of-type(2)::text@2 "1" => "2"
UPDATE: button::text "1" => "2"
```

# Update `{"items":["a","b","c"]}`
```html
<span>
  a:2
</span>
<span>
  b:2
</span>
<span>
  c:2
</span>
<button>
  2
</button>
```
## Change
```
INSERT: span:nth-of-type(3)
UPDATE: span:nth-of-type(3)::text@0 "" => "c"
UPDATE: span:nth-of-type(3)::text@2 "" => "2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  a:3
</span>
<span>
  b:3
</span>
<span>
  c:3
</span>
<button>
  3
</button>
```
## Change
```
UPDATE: span:nth-of-type(1)::text@2 "2" => "3"
UPDATE: span:nth-of-type(2)::text@2 "2" => "3"
UPDATE: span:nth-of-type(3)::text@2 "2" => "3"
UPDATE: button::text "2" => "3"
```

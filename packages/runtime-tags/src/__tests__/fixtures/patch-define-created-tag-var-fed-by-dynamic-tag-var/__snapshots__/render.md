# Render `{"show":false,"which":true,"a":"a"}`
```html
<button>
  1
</button>
```

# Update `{"show":true,"which":true,"a":"b"}`
```html
<i>
  one
</i>
<b>
  1
</b>
<span>
  b!
</span>
<button>
  1
</button>
```
## Change
```
INSERT: i, b, span
UPDATE: b::text " " => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<i>
  one
</i>
<b>
  2
</b>
<span>
  b!
</span>
<button>
  2
</button>
```
## Change
```
UPDATE: b::text "1" => "2"
UPDATE: button::text "1" => "2"
```

# Update `{"show":true,"which":false,"a":"c"}`
```html
<b>
  two
</b>
<b>
  2
</b>
<span>
  c?
</span>
<button>
  2
</button>
```
## Change
```
REMOVE: i
INSERT: b:nth-of-type(1)
UPDATE: span::text "b!" => "c?"
```

# Update `{"show":false,"which":false,"a":"d"}`
```html
<button>
  2
</button>
```
## Change
```
REMOVE: b
REMOVE: b
REMOVE: span
```

# Update `{"show":true,"which":false,"a":"e"}`
```html
<b>
  two
</b>
<b>
  2
</b>
<span>
  e?
</span>
<button>
  2
</button>
```
## Change
```
INSERT: b:nth-of-type(1), b:nth-of-type(2), span
UPDATE: b:nth-of-type(2)::text " " => "2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  two
</b>
<b>
  3
</b>
<span>
  e?
</span>
<button>
  3
</button>
```
## Change
```
UPDATE: b:nth-of-type(2)::text "2" => "3"
UPDATE: button::text "2" => "3"
```

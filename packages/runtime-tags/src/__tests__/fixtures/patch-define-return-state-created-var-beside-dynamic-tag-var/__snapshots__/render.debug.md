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
<p>
  1:b!
</p>
<button>
  1
</button>
```
## Change
```
INSERT: i, p
UPDATE: p::text@0 "" => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<i>
  one
</i>
<p>
  2:b!
</p>
<button>
  2
</button>
```
## Change
```
UPDATE: p::text@0 "1" => "2"
UPDATE: button::text "1" => "2"
```

# Update `{"show":true,"which":false,"a":"c"}`
```html
<b>
  two
</b>
<p>
  2:c?
</p>
<button>
  2
</button>
```
## Change
```
REMOVE: i
INSERT: b
UPDATE: p::text@2 "b!" => "c?"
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
REMOVE: p
```

# Update `{"show":true,"which":false,"a":"e"}`
```html
<b>
  two
</b>
<p>
  2:e?
</p>
<button>
  2
</button>
```
## Change
```
INSERT: b, p
UPDATE: p::text@0 "" => "2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  two
</b>
<p>
  3:e?
</p>
<button>
  3
</button>
```
## Change
```
UPDATE: p::text@0 "2" => "3"
UPDATE: button::text "2" => "3"
```

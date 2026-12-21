# Render `{"on":false,"note":"a"}`
```html
<button>
  0
</button>
<div>
  <b>
    a 0
  </b>
</div>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  1
</button>
<div>
  <b>
    a 1
  </b>
</div>
```
## Change
```
UPDATE: button::text "0" => "1"
UPDATE: div > b::text@2 "0" => "1"
```

# Update `{"on":true,"note":"b"}`
```html
<button>
  1
</button>
<button>
  toggle
</button>
```
## Change
```
REMOVE: div
INSERT: button:nth-of-type(2)
```

# Update
```js
document.querySelectorAll("button")[1].click();
```
```html
<button>
  1
</button>
<button>
  toggle
</button>
<b>
  b 1
</b>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "b"
UPDATE: b::text@2 "" => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  2
</button>
<button>
  toggle
</button>
<b>
  b 2
</b>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "1" => "2"
UPDATE: b::text@2 "1" => "2"
```

# Update `{"on":true,"note":"c"}`
```html
<button>
  2
</button>
<button>
  toggle
</button>
<b>
  c 2
</b>
```
## Change
```
UPDATE: b::text@0 "b" => "c"
```

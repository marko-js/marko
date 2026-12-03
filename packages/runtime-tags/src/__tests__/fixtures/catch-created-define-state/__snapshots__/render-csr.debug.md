# Render `{"label":"a"}`
```html
<p>
  ok
</p>
```

# Update `{"error":{},"label":"b"}`
```html
<b>
  SHOWN_x
</b>
<button>
  b:0
</button>
<button>
  own:0
</button>
```
## Change
```
REMOVE: p
INSERT: b, button:nth-of-type(1), button:nth-of-type(2)
UPDATE: b::text " " => "SHOWN_x"
UPDATE: button:nth-of-type(1)::text@0 "" => "b"
UPDATE: button:nth-of-type(1)::text@2 "" => "0"
UPDATE: button:nth-of-type(2)::text@4 "" => "0"
```

# Update
```html
<b>
  SHOWN_x
</b>
<button>
  b:0
</button>
<button>
  b:0
</button>
<button>
  own:0
</button>
<button>
  b:0
</button>
```
## Change
```
INSERT: button:nth-of-type(1)
INSERT: button:nth-of-type(4)
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<b>
  SHOWN_x
</b>
<button>
  b:1
</button>
<button>
  b:1
</button>
<button>
  own:1
</button>
<button>
  b:1
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text@2 "0" => "1"
UPDATE: button:nth-of-type(2)::text@2 "0" => "1"
UPDATE: button:nth-of-type(3)::text@4 "0" => "1"
UPDATE: button:nth-of-type(4)::text@2 "0" => "1"
```

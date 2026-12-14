# Render `{"large":true,"label":"a"}`
```html
<button>
  0
</button>
<p>
  ok
</p>
```

# Update `{"large":true,"error":{},"label":"b"}`
```html
<button>
  0
</button>
<strong>
  SHOWN_message1 0 b
</strong>
```
## Change
```
REMOVE: p
INSERT: strong
UPDATE: strong::text@0 "" => "SHOWN_message1"
UPDATE: strong::text@15 "" => "0"
UPDATE: strong::text@17 "" => "b"
```

# Update `{"large":false,"error":{},"label":"c"}`
```html
<button>
  0
</button>
<small>
  SHOWN_message1 0 c
</small>
```
## Change
```
REMOVE: strong
INSERT: small
UPDATE: small::text@0 "" => "SHOWN_message1"
UPDATE: small::text@15 "" => "0"
UPDATE: small::text@17 "" => "c"
```

# Update
```js
container.querySelector("button").click();
```
```html
<button>
  1
</button>
<small>
  SHOWN_message1 1 c
</small>
```
## Change
```
UPDATE: button::text "0" => "1"
UPDATE: small::text@15 "0" => "1"
```

# Update `{"large":true,"error":{},"label":"e"}`
```html
<button>
  1
</button>
<strong>
  SHOWN_message1 1 e
</strong>
```
## Change
```
REMOVE: small
INSERT: strong
UPDATE: strong::text@0 "" => "SHOWN_message1"
UPDATE: strong::text@15 "" => "1"
UPDATE: strong::text@17 "" => "e"
```

# Update `{"large":false,"label":"d"}`
```html
<button>
  1
</button>
<small>
  SHOWN_message1 1 d
</small>
```
## Change
```
REMOVE: strong
INSERT: small
UPDATE: small::text@0 "" => "SHOWN_message1"
UPDATE: small::text@15 "" => "1"
UPDATE: small::text@17 "" => "d"
```

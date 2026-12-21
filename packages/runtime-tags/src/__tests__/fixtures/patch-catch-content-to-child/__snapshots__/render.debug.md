# Render `{"label":"a"}`
```html
<button>
  0
</button>
<p>
  ok
</p>
```

# Update `{"error":{},"label":"b"}`
```html
<button>
  0
</button>
<div>
  <span>
    SHOWN_message1 0 b
  </span>
</div>
```
## Change
```
REMOVE: p
INSERT: div
UPDATE: div > span::text@15 "" => "0"
```

# Update `{"error":{},"label":"c"}`
```html
<button>
  0
</button>
<div>
  <span>
    SHOWN_message2 0 c
  </span>
</div>
```
## Change
```
REMOVE: div
INSERT: div
UPDATE: div > span::text@15 "" => "0"
```

# Update
```js
container.querySelector("button").click();
```
```html
<button>
  1
</button>
<div>
  <span>
    SHOWN_message2 1 c
  </span>
</div>
```
## Change
```
UPDATE: button::text "0" => "1"
UPDATE: div > span::text@15 "0" => "1"
```

# Update `{"error":{},"label":"e"}`
```html
<button>
  1
</button>
<div>
  <span>
    SHOWN_message3 1 e
  </span>
</div>
```
## Change
```
REMOVE: div
INSERT: div
UPDATE: div > span::text@15 "" => "1"
```

# Update `{"label":"d"}`
```html
<button>
  1
</button>
<p>
  ok
</p>
```
## Change
```
REMOVE: div
INSERT: p
UPDATE: p::text " " => "ok"
```

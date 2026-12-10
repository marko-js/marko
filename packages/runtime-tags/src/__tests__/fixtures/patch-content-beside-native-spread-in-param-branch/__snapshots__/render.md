# Render `{"value":1,"show":false}`
```html
<div>
  2
</div>
<button>
  inc
</button>
```

# Update `{"value":1,"show":true}`
```html
<div
  show=""
>
  2
</div>
2
<button>
  inc
</button>
```
## Change
```
UPDATE: div[show] null => ""
INSERT: ::text("2")
UPDATE: ::text " " => "2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div
  show=""
>
  3
</div>
3
<button>
  inc
</button>
```
## Change
```
UPDATE: div::text "2" => "3"
UPDATE: ::text "2" => "3"
```

# Update `{"value":5,"show":true}`
```html
<div
  show=""
>
  7
</div>
7
<button>
  inc
</button>
```
## Change
```
UPDATE: div::text "3" => "7"
UPDATE: ::text "3" => "7"
```

# Update `{"value":5,"show":false}`
```html
<div>
  7
</div>
<button>
  inc
</button>
```
## Change
```
REMOVE: ::text("7")
UPDATE: div[show] "" => null
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  8
</div>
<button>
  inc
</button>
```
## Change
```
UPDATE: div::text "7" => "8"
```

# Update `{"value":6,"show":true}`
```html
<div
  show=""
>
  9
</div>
9
<button>
  inc
</button>
```
## Change
```
UPDATE: div[show] null => ""
UPDATE: div::text "8" => "9"
INSERT: ::text("9")
UPDATE: ::text " " => "9"
```

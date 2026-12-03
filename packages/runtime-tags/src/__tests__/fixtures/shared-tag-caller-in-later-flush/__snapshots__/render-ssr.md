# Render
```html
<button>
  0
</button>
loading...
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  1
</button>
loading...
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update
```html
<button>
  1
</button>
<button>
  1
</button>
```
## Change
```
REMOVE: ::text("loading...")
INSERT: button:nth-of-type(2)
INSERT: button:nth-of-type(2)::text("1")
UPDATE: button:nth-of-type(2)::text "0" => "1"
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
  2
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "1" => "2"
UPDATE: button:nth-of-type(2)::text "1" => "2"
```

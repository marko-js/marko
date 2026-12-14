# Render `{"x":true,"name":"a"}`
```html
<button>
  toggle
</button>
<div>
  Hello
</div>
<div>
  Hi a
</div>
```

# Update `{"x":false,"name":"b"}`
```html
<button>
  toggle
</button>
<div>
  Hello
</div>
<div>
  Bye
</div>
```
## Change
```
REMOVE: div:nth-of-type(2)::text("Hi ")
REMOVE: div:nth-of-type(2)::text("a")
INSERT: div:nth-of-type(2)::text("Bye")
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<div>
  Goodbye
</div>
```
## Change
```
REMOVE: div
REMOVE: div::text("Hello")
INSERT: div::text("Goodbye")
```

# Update `{"x":true,"name":"c"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<div>
  Hello
</div>
<div>
  Hi c
</div>
```
## Change
```
REMOVE: div:nth-of-type(1)::text("Goodbye")
INSERT: div:nth-of-type(1)::text("Hello")
INSERT: div:nth-of-type(2)
INSERT: div:nth-of-type(2)::text("Hi "), div:nth-of-type(2)::text("c")
UPDATE: div:nth-of-type(2)::text@3 "" => "c"
```

# Update `{"x":false,"name":"d"}`
```html
<button>
  toggle
</button>
<div>
  Hello
</div>
<div>
  Bye
</div>
```
## Change
```
REMOVE: div:nth-of-type(2)::text("Hi ")
REMOVE: div:nth-of-type(2)::text("c")
INSERT: div:nth-of-type(2)::text("Bye")
```

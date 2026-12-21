# Render `{"title":"a"}`
```html
<div>
  <span>
    bad
  </span>
  <button>
    send
  </button>
</div>
<button>
  toggle
</button>
<p>
  a
</p>
```

# Update
```js
document.querySelector("div + button").click();
```
```html
<div />
<button>
  toggle
</button>
<p>
  a
</p>
```
## Change
```
REMOVE: div > button
REMOVE: div > span
```

# Update `{"title":"b"}`
```html
<div />
<button>
  toggle
</button>
<p>
  b
</p>
```
## Change
```
UPDATE: p::text "a" => "b"
```

# Update
```js
document.querySelector("div + button").click();
```
```html
<div>
  <span>
    bad
  </span>
  <button>
    send
  </button>
</div>
<button>
  toggle
</button>
<p>
  b
</p>
```
## Change
```
INSERT: div > span
UPDATE: div > span::text " " => "bad"
INSERT: div > button
```

# Update `{"title":"c"}`
```html
<div>
  <span>
    bad
  </span>
  <button>
    send
  </button>
</div>
<button>
  toggle
</button>
<p>
  c
</p>
```
## Change
```
UPDATE: p::text "b" => "c"
```

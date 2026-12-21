# Render `{"title":"a"}`
```html
<div>
  <textarea />
  <div>
    <button>
      send
    </button>
  </div>
</div>
<p>
  a
</p>
```

# Update
```js
document.querySelector("div div button").click();
```
```html
<div>
  <textarea />
  <div>
    <span>
      bad
    </span>
    <button>
      send
    </button>
  </div>
</div>
<p>
  a
</p>
```
## Change
```
INSERT: div > div > span
UPDATE: div > div > span::text " " => "bad"
```

# Update `{"title":"b"}`
```html
<div>
  <textarea />
  <div>
    <span>
      bad
    </span>
    <button>
      send
    </button>
  </div>
</div>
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
document.querySelector("div div button").click();
```
```html
<div>
  <textarea />
  <div>
    <button>
      send
    </button>
  </div>
</div>
<p>
  b
</p>
```
## Change
```
REMOVE: div > div > span
```

# Update `{"title":"c"}`
```html
<div>
  <textarea />
  <div>
    <button>
      send
    </button>
  </div>
</div>
<p>
  c
</p>
```
## Change
```
UPDATE: p::text "b" => "c"
```

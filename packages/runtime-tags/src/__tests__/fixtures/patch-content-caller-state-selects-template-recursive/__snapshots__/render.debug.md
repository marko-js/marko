# Render `{"title":"a"}`
```html
<div>
  <div />
</div>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"title":"b","open":true}`
```html
<div>
  <div>
    <button>
      send b
    </button>
  </div>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div > div > button
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div>
  <button>
    send b
  </button>
  <div>
    <button>
      send b
    </button>
  </div>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div > button
UPDATE: div > button::text@5 "" => "b"
```

# Update `{"title":"c","open":false}`
```html
<div>
  <button>
    send c
  </button>
  <div />
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: div > button::text@5 "b" => "c"
REMOVE: div > div > button
```

# Update `{"title":"d","open":true}`
```html
<div>
  <button>
    send d
  </button>
  <div>
    <button>
      send d
    </button>
  </div>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: div > button::text@5 "c" => "d"
INSERT: div > div > button
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div>
  <div>
    <button>
      send d
    </button>
  </div>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: div > button
```

# Update `{"title":"e","open":true}`
```html
<div>
  <div>
    <button>
      send e
    </button>
  </div>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: div > div > button::text@5 "d" => "e"
```

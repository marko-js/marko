# Render
```html
<div />
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"open":true}`
```html
<div>
  <button>
    send
  </button>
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
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div>
  <span>
    bad
  </span>
  <button>
    send
  </button>
  <button>
    send
  </button>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div > span
UPDATE: div > span::text " " => "bad"
INSERT: div > button:nth-of-type(1)
```

# Update `{"open":false}`
```html
<div>
  <span>
    bad
  </span>
  <button>
    send
  </button>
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

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div />
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: div > button
REMOVE: div > span
```

# Update `{"open":true}`
```html
<div>
  <button>
    send
  </button>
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
```

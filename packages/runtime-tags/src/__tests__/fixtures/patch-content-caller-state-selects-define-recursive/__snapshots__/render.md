# Render `{"title":"a"}`
```html
<div />
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"title":"b","open":true}`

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
    send b
  </button>
  <button>
    send b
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
UPDATE: div > button:nth-of-type(1)::text@5 "" => "b"
INSERT: div > button:nth-of-type(2)
UPDATE: div > button:nth-of-type(2)::text@5 "" => "b"
```

# Update `{"title":"c","open":false}`
```html
<div>
  <span>
    bad
  </span>
  <button>
    send c
  </button>
  <button>
    send c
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
UPDATE: div > button:nth-of-type(1)::text@5 "b" => "c"
UPDATE: div > button:nth-of-type(2)::text@5 "b" => "c"
```

# Update `{"title":"d","open":true}`
```html
<div>
  <span>
    bad
  </span>
  <button>
    send d
  </button>
  <button>
    send d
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
UPDATE: div > button:nth-of-type(1)::text@5 "c" => "d"
UPDATE: div > button:nth-of-type(2)::text@5 "c" => "d"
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
REMOVE: div > :is(span, button, button)
```

# Update `{"title":"e","open":true}`

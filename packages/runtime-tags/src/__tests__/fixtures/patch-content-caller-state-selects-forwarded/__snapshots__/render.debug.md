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
```html
<div>
  <span />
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
INSERT: div > span, div > button
UPDATE: div > span::text " " => ""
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
UPDATE: div > span::text "" => "bad"
```

# Update `{"title":"c","open":false}`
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
REMOVE: div > :is(span, button)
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
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div > span, div > button
UPDATE: div > span::text " " => "bad"
```

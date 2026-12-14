# Render
```html
<div />
<button
  class="mark"
>
  mark
</button>
<div />
<button
  class="mark"
>
  mark
</button>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"error":"a"}`
```html
<div />
<button
  class="mark"
>
  mark
</button>
<div>
  <span>
    a
  </span>
  <button>
    send
  </button>
</div>
<button
  class="mark"
>
  mark
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div:nth-of-type(2) > span, div:nth-of-type(2) > button
```

# Update
```js
for (const button of document.querySelectorAll(selector)) {
  button.click();
}
```
```html
<div>
  <span>
    client
  </span>
  <button>
    send
  </button>
</div>
<button
  class="mark"
>
  mark
</button>
<div>
  <span>
    a
  </span>
  <button>
    send
  </button>
</div>
<button
  class="mark"
>
  mark
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div:nth-of-type(1) > span
UPDATE: div:nth-of-type(1) > span::text " " => "client"
INSERT: div:nth-of-type(1) > button
```

# Update
```js
for (const button of document.querySelectorAll(selector)) {
  button.click();
}
```
```html
<div>
  <span>
    client
  </span>
  <button>
    send!
  </button>
</div>
<button
  class="mark"
>
  mark
</button>
<div>
  <span>
    a
  </span>
  <button>
    send!
  </button>
</div>
<button
  class="mark"
>
  mark
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: div:nth-of-type(1) > button::text("send")
INSERT: div:nth-of-type(1) > button::text("send!")
REMOVE: div:nth-of-type(2) > button::text("send")
INSERT: div:nth-of-type(2) > button::text("send!")
```

# Update `{}`
```html
<div>
  <span>
    client
  </span>
  <button>
    send!
  </button>
</div>
<button
  class="mark"
>
  mark
</button>
<div />
<button
  class="mark"
>
  mark
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: div:nth-of-type(2) > :is(span, button)
```

# Update `{"error":"b"}`
```html
<div>
  <span>
    client
  </span>
  <button>
    send!
  </button>
</div>
<button
  class="mark"
>
  mark
</button>
<div>
  <span>
    b
  </span>
  <button>
    send
  </button>
</div>
<button
  class="mark"
>
  mark
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div:nth-of-type(2) > span, div:nth-of-type(2) > button
```

# Update
```js
for (const button of document.querySelectorAll(selector)) {
  button.click();
}
```
```html
<div>
  <span>
    client
  </span>
  <button>
    send!!
  </button>
</div>
<button
  class="mark"
>
  mark
</button>
<div>
  <span>
    b
  </span>
  <button>
    send!
  </button>
</div>
<button
  class="mark"
>
  mark
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: div:nth-of-type(1) > button::text("send!")
INSERT: div:nth-of-type(1) > button::text("send!!")
REMOVE: div:nth-of-type(2) > button::text("send")
INSERT: div:nth-of-type(2) > button::text("send!")
```

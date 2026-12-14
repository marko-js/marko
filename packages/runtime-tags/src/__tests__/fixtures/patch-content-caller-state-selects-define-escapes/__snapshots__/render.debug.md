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
  <section>
    <button>
      send b
    </button>
  </section>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div > section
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
  <section>
    <button>
      send b
    </button>
  </section>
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
INSERT: div > button
UPDATE: div > button::text@5 "" => "b"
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
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: div > section
UPDATE: div > button::text@5 "b" => "c"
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
  <section>
    <button>
      send d
    </button>
  </section>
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
INSERT: div > section
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div>
  <section>
    <button>
      send d
    </button>
  </section>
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
REMOVE: div > span
```

# Update `{"title":"e","open":true}`
```html
<div>
  <section>
    <button>
      send e
    </button>
  </section>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: div > section > button::text@5 "d" => "e"
```

# Render `{"title":"a"}`
```html
<div>
  <textarea />
  <div>
    <button>
      send a
    </button>
  </div>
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
  <textarea />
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
UPDATE: div > div > button::text@5 "a" => "b"
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div>
  <textarea />
  <div>
    <span>
      bad
    </span>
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
INSERT: div > div > span
UPDATE: div > div > span::text " " => "bad"
```

# Update `{"title":"c","open":false}`
```html
<div>
  <textarea />
  <div>
    <span>
      bad
    </span>
    <button>
      send c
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
UPDATE: div > div > button::text@5 "b" => "c"
```

# Update `{"title":"d","open":true}`
```html
<div>
  <textarea />
  <div>
    <span>
      bad
    </span>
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
UPDATE: div > div > button::text@5 "c" => "d"
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div>
  <textarea />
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
REMOVE: div > div > span
```

# Update `{"title":"e","open":true}`
```html
<div>
  <textarea />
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

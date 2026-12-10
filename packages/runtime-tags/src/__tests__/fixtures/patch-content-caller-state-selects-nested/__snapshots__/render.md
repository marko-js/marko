# Render `{"title":"a"}`
```html
<div>
  <textarea />
  <div>
    <button>
      <i>
        -
      </i>
    </button>
  </div>
</div>
<button
  class="toggle"
>
  toggle
</button>
<p>
  a
</p>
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
      <i>
        -
      </i>
    </button>
  </div>
</div>
<button
  class="toggle"
>
  toggle
</button>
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
      <i>
        -
      </i>
    </button>
  </div>
</div>
<button
  class="toggle"
>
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
document.querySelector(".toggle").click();
```
```html
<div>
  <textarea />
  <div>
    <button>
      <i>
        -
      </i>
    </button>
  </div>
</div>
<button
  class="toggle"
>
  toggle
</button>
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
      <i>
        -
      </i>
    </button>
  </div>
</div>
<button
  class="toggle"
>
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

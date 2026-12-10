# Render `{"href":"/a"}`
```html
<div>
  <textarea />
  <div>
    <a
      href="/a"
    >
      <i>
        x
      </i>
    </a>
  </div>
</div>
<button
  class="toggle"
>
  toggle
</button>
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
    <a
      href="/a"
    >
      <i>
        x
      </i>
    </a>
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

# Update `{"href":"/b"}`
```html
<div>
  <textarea />
  <div>
    <span>
      bad
    </span>
    <a
      href="/b"
    >
      <i>
        x
      </i>
    </a>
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
UPDATE: div > div > a[href] "/a" => "/b"
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<div>
  <textarea />
  <div>
    <a
      href="/b"
    >
      <i>
        x
      </i>
    </a>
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

# Update `{"href":"/c"}`
```html
<div>
  <textarea />
  <div>
    <a
      href="/c"
    >
      <i>
        x
      </i>
    </a>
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
UPDATE: div > div > a[href] "/b" => "/c"
```

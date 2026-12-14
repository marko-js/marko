# Render `{"label":"a"}`
```html
<div>
  <textarea />
  <div>
    <button>
      send 
    </button>
  </div>
</div>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"label":"b","open":true}`
```html
<div>
  <textarea />
  <div>
    <button>
      send 
    </button>
  </div>
</div>
<button>
  send b
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: button:nth-of-type(1)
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
      send 
    </button>
  </div>
</div>
<button>
  send b
</button>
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

# Update `{"label":"c","open":false}`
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
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: button
```

# Update `{"label":"d","open":true}`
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
<button>
  send d
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: button:nth-of-type(1)
```

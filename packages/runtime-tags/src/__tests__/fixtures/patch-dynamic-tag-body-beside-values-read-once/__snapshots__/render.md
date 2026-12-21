# Render `{"wide":false,"user":{"name":"a","email":"SECRET_a"},"once":{},"same":{},"own":{"name":"a"}}`
```html
<main>
  <i>
    a
  </i>
</main>
<button />
```

# Update `{"wide":false,"user":{"name":"b","email":"SECRET_b"},"once":{},"same":{},"own":{"name":"b"}}`
```html
<main>
  <i>
    b
  </i>
</main>
<button />
```
## Change
```
UPDATE: main > i::text "a" => "b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <i>
    b
  </i>
</main>
<button>
  once b,same b,b,b wrapped
</button>
```
## Change
```
UPDATE: button::text "" => "once b,same b,b,b wrapped"
```

# Update `{"wide":false,"user":{"name":"c","email":"SECRET_c"},"once":{},"same":{},"own":{"name":"c"}}`
```html
<main>
  <i>
    c
  </i>
</main>
<button>
  once b,same b,b,b wrapped
</button>
```
## Change
```
UPDATE: main > i::text "b" => "c"
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <i>
    c
  </i>
</main>
<button>
  once c,same c,c,c wrapped
</button>
```
## Change
```
UPDATE: button::text "once b,same b,b,b wrapped" => "once c,same c,c,c wrapped"
```

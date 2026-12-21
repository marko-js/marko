# Render `{"show":true,"on":false,"note":"a"}`
```html
<main>
  <div>
    a!
  </div>
  <div>
    <em>
      a!
    </em>
  </div>
</main>
```

# Update `{"show":true,"on":false,"note":"b"}`
```html
<main>
  <div>
    b!
  </div>
  <div>
    <em>
      b!
    </em>
  </div>
</main>
```
## Change
```
REMOVE: main > div:nth-of-type(1)::text("a!")
INSERT: main > div:nth-of-type(1)::text("b!")
UPDATE: main > div:nth-of-type(2) > em::text "a!" => "b!"
```

# Update `{"show":true,"on":true,"note":"c"}`
```html
<main>
  <div>
    c!
  </div>
  <button
    class="toggle"
  >
    toggle
  </button>
  <em>
    c!
  </em>
</main>
```
## Change
```
REMOVE: main > div
REMOVE: main > div::text("b!")
INSERT: main > div::text("c!")
INSERT: .toggle
INSERT: main > em
UPDATE: main > em::text " " => "c!"
```

# Update
```js
for (const b of document.querySelectorAll(".toggle"))
b.click();
```
```html
<main>
  <div>
    c!
  </div>
  <button
    class="toggle"
  >
    toggle
  </button>
</main>
```
## Change
```
REMOVE: main > em
```

# Update
```js
for (const b of document.querySelectorAll(".toggle"))
b.click();
```
```html
<main>
  <div>
    c!
  </div>
  <button
    class="toggle"
  >
    toggle
  </button>
  <em>
    c!
  </em>
</main>
```
## Change
```
INSERT: main > em
UPDATE: main > em::text " " => "c!"
```

# Update `{"show":true,"on":false,"note":"d"}`
```html
<main>
  <div>
    d!
  </div>
  <div>
    <em>
      d!
    </em>
  </div>
</main>
```
## Change
```
REMOVE: main > button
REMOVE: main > em
REMOVE: main > div:nth-of-type(1)::text("c!")
INSERT: main > div:nth-of-type(1)::text("d!")
INSERT: main > div:nth-of-type(2)
UPDATE: main > div:nth-of-type(2) > em::text " " => "d!"
```

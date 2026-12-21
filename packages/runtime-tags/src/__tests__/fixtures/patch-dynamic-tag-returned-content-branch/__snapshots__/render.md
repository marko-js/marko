# Render `{"show":false,"label":"a"}`

# Update `{"show":true,"label":"b"}`
```html
<i />
<hr />
<header>
  <button>
    b
  </button>
</header>
<footer>
  <button>
    b
  </button>
</footer>
<main>
  <button>
    b
  </button>
</main>
```
## Change
```
INSERT: i, hr, header, footer, main
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
## Console
```
LOG "b"
LOG "b"
LOG "b"
```

# Update `{"show":true,"label":"c"}`
```html
<i />
<hr />
<header>
  <button>
    c
  </button>
</header>
<footer>
  <button>
    c
  </button>
</footer>
<main>
  <button>
    c
  </button>
</main>
```
## Change
```
UPDATE: header > button::text "b" => "c"
UPDATE: footer > button::text "b" => "c"
UPDATE: main > button::text "b" => "c"
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
## Console
```
LOG "c"
LOG "c"
LOG "c"
```

# Update `{"show":false,"label":"d"}`
## Change
```
REMOVE: footer
REMOVE: header
REMOVE: hr
REMOVE: i
REMOVE: main
```

# Update `{"show":true,"label":"e"}`
```html
<i />
<hr />
<header>
  <button>
    e
  </button>
</header>
<footer>
  <button>
    e
  </button>
</footer>
<main>
  <button>
    e
  </button>
</main>
```
## Change
```
INSERT: i, hr, header, footer, main
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
## Console
```
LOG "e"
LOG "e"
LOG "e"
```

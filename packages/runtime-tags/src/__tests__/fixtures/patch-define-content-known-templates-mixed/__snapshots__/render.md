# Render `{"$global":{"data":{"on":false,"label":"a"}}}`

# Update `{"$global":{"data":{"on":true,"label":"b"}}}`
```html
<div>
  <p>
    <button>
      b
    </button>
  </p>
</div>
```
## Change
```
INSERT: div
```

# Update
```js
document.querySelector("button").click();
```
## Console
```
LOG "b"
```

# Update `{"$global":{"data":{"on":true,"as":true,"label":"c"}}}`
```html
<section>
  <button>
    c
  </button>
</section>
```
## Change
```
REMOVE: div
INSERT: section
INSERT: section > button
UPDATE: section > button::text " " => "c"
```

# Update
```js
document.querySelector("button").click();
```
## Console
```
LOG "c"
```

# Update `{"$global":{"data":{"on":true,"as":false,"label":"d"}}}`
```html
<div>
  <p>
    <button>
      d
    </button>
  </p>
</div>
```
## Change
```
REMOVE: section
INSERT: div
INSERT: div > p
INSERT: div > p > button
UPDATE: div > p > button::text " " => "d"
```

# Update
```js
document.querySelector("button").click();
```
## Console
```
LOG "d"
```

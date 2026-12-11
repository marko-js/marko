# Render
```html
<main>
  <button>
    0
  </button>
  loading
</main>
```

# Update
```js
const renders = (document.defaultView).M;
const prefix = renders[Object.keys(renders)[0]].i;
const div = document.createElement("div");
div.id = "foreign";
div.appendChild(document.createComment(prefix + "%999 a"));
document.body.appendChild(div);
```
```html
<main>
  <button>
    0
  </button>
  loading
</main>
<div
  id="foreign"
/>
```
## Change
```
INSERT: #foreign
```

# Update
```html
<main>
  <button>
    0
  </button>
  a
</main>
<div
  id="foreign"
/>
```
## Change
```
REMOVE: main::text("loading")
INSERT: main::text("a")
```

# Update assertForeignUntouched

# Update
```html
<main>
  <button>
    0
  </button>
  ab
</main>
<div
  id="foreign"
/>
```
## Change
```
INSERT: main::text("b")
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <button>
    1
  </button>
  ab
</main>
<div
  id="foreign"
/>
```
## Change
```
UPDATE: main > button::text "0" => "1"
```

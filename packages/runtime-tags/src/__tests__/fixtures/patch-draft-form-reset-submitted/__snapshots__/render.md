# Render `{"note":"n1"}`
```html
<form
  action="/save"
  method="POST"
>
  <input
    name="note"
    value="n1"
  />
  <button>
    save
  </button>
  <button
    type="reset"
  >
    reset
  </button>
</form>
<a
  href="/other"
>
  other
</a>
<p>
  n1
</p>
```

# Update
```js
const el = document.querySelector("input");
el.value = text;
el.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```
```html
<form
  action="/save"
  method="POST"
>
  <input
    default-value="n1"
    name="note"
    value="note typed"
  />
  <button>
    save
  </button>
  <button
    type="reset"
  >
    reset
  </button>
</form>
<a
  href="/other"
>
  other
</a>
<p>
  note typed
</p>
```
## Change
```
UPDATE: p::text "n1" => "note typed"
```

# Update `{"note":"n2"}`
```html
<form
  action="/save"
  method="POST"
>
  <input
    name="note"
    value="note typed"
  />
  <button>
    save
  </button>
  <button
    type="reset"
  >
    reset
  </button>
</form>
<a
  href="/other"
>
  other
</a>
<p>
  note typed
</p>
```
## Change
```
UPDATE: form > input[value] "n1" => "note typed"
```

# Update assertShown

# Update `{"note":"n3"}`

# Update assertShown

# Update
```js
const el = document.querySelector("input");
el.value = text;
el.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```
```html
<form
  action="/save"
  method="POST"
>
  <input
    default-value="note typed"
    name="note"
    value="note again"
  />
  <button>
    save
  </button>
  <button
    type="reset"
  >
    reset
  </button>
</form>
<a
  href="/other"
>
  other
</a>
<p>
  note again
</p>
```
## Change
```
UPDATE: p::text "note typed" => "note again"
```

# Update
```js
document.querySelector("[type=reset]").click();
```

# Update
```html
<form
  action="/save"
  method="POST"
>
  <input
    default-value="note typed"
    name="note"
    value="n3"
  />
  <button>
    save
  </button>
  <button
    type="reset"
  >
    reset
  </button>
</form>
<a
  href="/other"
>
  other
</a>
<p>
  n3
</p>
```
## Change
```
UPDATE: p::text "note again" => "n3"
UPDATE: p::text "note typed" => "n3"
```

# Update assertShown

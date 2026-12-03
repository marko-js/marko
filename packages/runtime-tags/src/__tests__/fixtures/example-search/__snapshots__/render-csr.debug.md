# Render `{"results":{}}`
```html
<form
  action="/search"
>
  <input
    name="q"
  />
</form>
<p>
  Results for: 
</p>
```

# Update
```js
const input = document.querySelector("input");
input.value = text;
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```
```html
<form
  action="/search"
>
  <input
    name="q"
    value="app"
  />
</form>
<p>
  Results for: 
</p>
<ul>
  all
</ul>
```
## Change
```
INSERT: ul
UPDATE: ul::text " " => "all"
```

# Update
```js
document
  .querySelector("input") 
  .dispatchEvent(
    new document.defaultView.Event("change", { bubbles: true }),
  );
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<form
  action="/search"
>
  <input
    name="q"
    value="app"
  />
</form>
<p
  class="pending"
>
  Results for: 
</p>
<ul>
  all
</ul>
```
## Change
```
UPDATE: .pending[class] null => "pending"
```

# Update
```js
const input = document.querySelector("input");
input.value = text;
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update
```js
const window = document.defaultView;
window.dispatchEvent(
  new window.PageTransitionEvent("pageshow", { persisted: true }),
);
```
```html
<form
  action="/search"
>
  <input
    name="q"
    value="appl"
  />
</form>
<p
  class=""
>
  Results for: 
</p>
<ul>
  all
</ul>
```
## Change
```
UPDATE: p[class] "pending" => ""
```

# Update assertKeepsTyped

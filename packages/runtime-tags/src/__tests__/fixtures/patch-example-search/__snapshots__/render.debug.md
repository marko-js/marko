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
<ul>
  all
</ul>
```

# Update `{"q":"app","results":{"value":"app results"}}`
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
  Results for: app
</p>
<i>
  loading
</i>
```
## Change
```
REMOVE: ul
UPDATE: .pending[class] null => "pending"
UPDATE: .pending::text@13 "" => "app"
INSERT: i
```

# Update
```js
const input = document.querySelector("input");
input.value = text;
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"q":"app","results":{"value":"app results"}}`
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
  class="pending"
>
  Results for: app
</p>
<ul>
  app results
</ul>
```
## Change
```
REMOVE: i
INSERT: ul
```

# Update assertKeepsTyped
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
  Results for: app
</p>
<ul>
  app results
</ul>
```
## Change
```
UPDATE: p[class] "pending" => ""
```

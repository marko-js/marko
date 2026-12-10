# Render `{"post":{"title":"Post 1"}}`
```html
<p>
  Post 1
</p>
<button
  class="open"
>
  Edit
</button>
```

# Update
```js
document.querySelector(".open").click();
```
```html
<form
  method="post"
>
  <input
    name="title"
    value="Post 1"
  />
</form>
<h1>
  Post 1
</h1>
<p>
  Post 1
</p>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
INSERT: form, h1
UPDATE: form > input[value] null => "Post 1"
UPDATE: h1::text " " => "Post 1"
```

# Update
```js
const el = document.querySelector("[name=title]");
el.value = "Typed";
el.dispatchEvent(new document.defaultView.Event("input", { bubbles: true }));
```
```html
<form
  method="post"
>
  <input
    default-value="Post 1"
    name="title"
    value="Typed"
  />
</form>
<h1>
  Typed
</h1>
<p>
  Post 1
</p>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
UPDATE: h1::text "Post 1" => "Typed"
```

# Update `{"post":{"title":"Post 2"}}`
```html
<form
  method="post"
>
  <input
    default-value="Post 1"
    name="title"
    value="Typed"
  />
</form>
<h1>
  Typed
</h1>
<p>
  Post 2
</p>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
UPDATE: p::text "Post 1" => "Post 2"
```

# Update assertEdit

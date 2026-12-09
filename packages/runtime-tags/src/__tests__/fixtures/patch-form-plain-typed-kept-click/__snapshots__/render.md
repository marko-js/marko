# Render `{"post":{"title":"Post 1"}}`
```html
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
<button
  class="open"
>
  Edit
</button>
```
## Change
```
INSERT: form
UPDATE: form > input[value] null => "Post 1"
```

# Update
```js
const el = document.querySelector("[name=title]");
el.value = "Typed";
el.dispatchEvent(new document.defaultView.Event("input", { bubbles: true }));
```

# Update `{"post":{"title":"Post 2"}}`
```html
<form
  method="post"
>
  <input
    default-value="Post 2"
    name="title"
    value="Typed"
  />
</form>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
UPDATE: form > input[value] "Post 1" => "Post 2"
```

# Update assertTyped

# Render `{"post":{"title":"Post 1"}}`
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
```
## Change
```
UPDATE: p::text "Post 1" => "Post 2"
```

# Update assertEdit

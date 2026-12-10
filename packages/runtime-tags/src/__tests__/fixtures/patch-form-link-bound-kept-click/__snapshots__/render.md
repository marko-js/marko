# Render `{"post":{"title":"Post 1","tags":"a"},"next":"/posts/2"}`
```html
<a
  href="/posts/2"
>
  Next
</a>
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
  <input
    name="tags"
    value="a"
  />
</form>
<h1>
  Post 1
</h1>
<a
  href="/posts/2"
>
  Next
</a>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
INSERT: form, h1
UPDATE: form > input:nth-of-type(1)[value] null => "Post 1"
UPDATE: form > input:nth-of-type(2)[value] null => "a"
UPDATE: h1::text " " => "Post 1"
```

# Update `{"post":{"title":"Post 2","tags":"b"},"next":"/posts/3"}`
```html
<form
  method="post"
>
  <input
    name="title"
    value="Post 1"
  />
  <input
    default-value="b"
    name="tags"
    value="a"
  />
</form>
<h1>
  Post 1
</h1>
<a
  href="/posts/3"
>
  Next
</a>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
UPDATE: form > input:nth-of-type(2)[value] "a" => "b"
UPDATE: a[href] "/posts/2" => "/posts/3"
```

# Update assertLink

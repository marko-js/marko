# Render
```html
<button>
  next
</button>
<h1>
  Post 1
</h1>
<textarea>
  Post 1
</textarea>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  next
</button>
<h1>
  Post 2
</h1>
<textarea
  default-value="Post 2"
>
  Post 1
</textarea>
```
## Change
```
UPDATE: h1::text "Post 1" => "Post 2"
REMOVE: textarea::text("Post 1")
INSERT: textarea::text("Post 2")
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  next
</button>
<h1>
  Post 3
</h1>
<textarea
  default-value="Post 3"
>
  Post 1
</textarea>
```
## Change
```
UPDATE: h1::text "Post 2" => "Post 3"
REMOVE: textarea::text("Post 2")
INSERT: textarea::text("Post 3")
```

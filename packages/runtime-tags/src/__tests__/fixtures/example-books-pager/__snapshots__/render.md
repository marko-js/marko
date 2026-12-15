# Render `{"page":1}`
```html
<a
  href="?page=2"
>
  Next
</a>
<p>
  Page 1
</p>
```

# Update
```js
const link = document.querySelector("a");
let followed;
link.addEventListener("click", () => (followed = link.getAttribute("href")));
link.click();
assert.equal(followed, "?page=2");
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<a
  href="?page=2"
>
  Next
</a>
<p
  class=""
>
  Page 1
</p>
```
## Change
```
UPDATE: a[href] "?page=2" => "?page=2"
UPDATE: a[href] "?page=3" => "?page=2"
UPDATE: p[class] "pending" => ""
UPDATE: p[class] null => ""
UPDATE: p::text@5 "1" => "1"
UPDATE: p::text@5 "2" => "1"
```

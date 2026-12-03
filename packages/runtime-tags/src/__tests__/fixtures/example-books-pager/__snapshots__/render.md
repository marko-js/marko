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
  href="?page=3"
>
  Next
</a>
<p
  class="pending"
>
  Page 2
</p>
```
## Change
```
UPDATE: a[href] "?page=2" => "?page=3"
UPDATE: .pending[class] null => "pending"
UPDATE: .pending::text@5 "1" => "2"
```

# Update
```js
const window = document.defaultView;
window.dispatchEvent(
  new window.PageTransitionEvent("pageshow", { persisted: true }),
);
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
UPDATE: a[href] "?page=3" => "?page=2"
UPDATE: p[class] "pending" => ""
UPDATE: p::text@5 "2" => "1"
```

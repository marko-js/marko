# Render
```html
<p>
  idle
</p>
<input />
```

# Update
```js
const input = document.querySelector("input");
const window = document.defaultView;
input.dispatchEvent(new window.Event("input", { bubbles: true }));
await frames(document);
input.dispatchEvent(new window.Event("input", { bubbles: true }));
await frames(document);
window.settles[0]();
await frames(document);
window.settles[1]();
await frames(document);
assert.equal(document.querySelector("p").textContent, "idle");
```
```html
<p>
  idle
</p>
<input />
```
## Change
```
UPDATE: p::text "idle" => "idle"
UPDATE: p::text "pending" => "idle"
```

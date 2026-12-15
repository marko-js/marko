# Render
```html
<a
  href="/next"
>
  0 idle
</a>
<input />
<button>
  0
</button>
```

# Update
```js
const link = document.querySelector("a");
link.click();
await Promise.resolve();
assert.equal(link.textContent, "0 idle", "the flush waits for the frame");
await nextFrame(document);
assert.equal(link.textContent, "1 idle");
```
```html
<a
  href="/next"
>
  1 idle
</a>
<input />
<button>
  1
</button>
```
## Change
```
UPDATE: a::text@0 "0" => "1"
UPDATE: a::text@2 "idle" => "idle"
UPDATE: a::text@2 "pending" => "idle"
UPDATE: button::text "0" => "1"
```

# Update
```js
await settled(document);
const window = document.defaultView;
document
  .querySelector("input") 
  .dispatchEvent(new window.Event("input", { bubbles: true }));
await Promise.resolve();
assert.equal(document.querySelector("a").textContent, "2 pending");
```
```html
<a
  href="/next"
>
  2 idle
</a>
<input />
<button>
  2
</button>
```
## Change
```
UPDATE: a::text@0 "1" => "2"
UPDATE: a::text@2 "idle" => "idle"
UPDATE: a::text@2 "pending" => "idle"
UPDATE: button::text "1" => "2"
```

# Update
```js
await settled(document);
const button = document.querySelector("button");
button.click();
await Promise.resolve();
assert.equal(button.textContent, "3");
```
```html
<a
  href="/next"
>
  3 idle
</a>
<input />
<button>
  3
</button>
```
## Change
```
UPDATE: a::text@0 "2" => "3"
UPDATE: button::text "2" => "3"
```

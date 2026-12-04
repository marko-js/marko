# Render
```html
<button
  class="act"
>
  1
</button>
<button
  class="bump"
>
  bump
</button>
```

# Update
```js
document.querySelector("button.act").click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<button
  class="act"
>
  1
</button>
<button
  class="bump"
>
  bump
</button>
```
## Change
```
UPDATE: .act::text "1" => "1"
UPDATE: .act::text "5" => "1"
```

# Update
```js
document.querySelector("button.bump").click();
await new Promise(document.defaultView.requestAnimationFrame);
const act = document.querySelector("button.act");
act.click();
await new Promise(setImmediate);
assert.equal(act.textContent, "2");
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<button
  class="act"
>
  2
</button>
<button
  class="bump"
>
  bump
</button>
```
## Change
```
UPDATE: .act::text "1" => "2"
UPDATE: .act::text "2" => "2"
UPDATE: .act::text "5" => "2"
```

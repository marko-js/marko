# Render
```html
<button
  class="save"
>
  Save
</button>
<button
  class="refresh"
>
  Refresh
</button>
<p>
  original
</p>
```

# Update
```js
document.querySelector(".save").click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<button
  class="save"
>
  Save
</button>
<button
  class="refresh"
>
  Refresh
</button>
<p>
  saving
</p>
```
## Change
```
UPDATE: p::text "original" => "saving"
```

# Update
```js
document.querySelector(".refresh").click();
await new Promise(document.defaultView.requestAnimationFrame);
```

# Update
```js
(document.defaultView).saved();
await new Promise(setImmediate);
```
```html
<button
  class="save"
>
  Save
</button>
<button
  class="refresh"
>
  Refresh
</button>
<p>
  edited
</p>
```
## Change
```
UPDATE: p::text "saving" => "edited"
```

# Update
```js
(document.defaultView).refreshed();
await new Promise(setImmediate);
```

# Update checkEdit

# Render
```html
<button
  id="go"
>
  go
</button>
<button
  id="activate"
>
  activate
</button>
<div
  class="light"
  id="a"
  style="color:red"
/>
```

# Update
```js
d.getElementById("activate").click();
```
```html
<button
  id="go"
>
  go
</button>
<button
  id="activate"
>
  activate
</button>
<div
  class="light extra"
  id="a"
  style="--x:1;color:red"
/>
```
## Change
```
UPDATE: #a[class] "light" => "light extra"
UPDATE: #a[style] "color:red" => "color: red; --x: 1;"
```

# Update
```js
d.getElementById("go").click();
```
```html
<button
  id="go"
>
  go
</button>
<button
  id="activate"
>
  activate
</button>
<div
  class="dark extra"
  id="a"
  style="--x:1;color:blue"
/>
```
## Change
```
UPDATE: #a[class] "light extra" => "dark extra"
UPDATE: #a[style] "color: red; --x: 1;" => "color:blue;--x:1"
```

# Update
```js
const a = d.getElementById("a");
assert.deepEqual(
  [a.className, a.style.getPropertyValue("--x")],
  ["dark extra", "1"],
);
```

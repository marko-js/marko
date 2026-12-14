# Render `{"x":1,"y":1,"show":true}`
```html
<p>
  1
</p>
<button
  class="hold"
>
  hold
</button>
<button
  class="cmp"
>
  -
</button>
```

# Update
```js
for (const button of document.querySelectorAll(".hold")) {
  button.click();
}
```

# Update
```js
for (const button of document.querySelectorAll(".cmp")) {
  button.click();
}
```
```html
<p>
  1
</p>
<button
  class="hold"
>
  hold
</button>
<button
  class="cmp"
>
  f:1
</button>
```
## Change
```
UPDATE: .cmp::text "-" => "f:1"
```
## Console
```
LOG "same:f:1"
```

# Update `{"x":1,"y":2,"show":true}`
```html
<p>
  2
</p>
<button
  class="hold"
>
  hold
</button>
<button
  class="cmp"
>
  f:1
</button>
```
## Change
```
UPDATE: p::text "1" => "2"
```

# Update
```js
for (const button of document.querySelectorAll(".cmp")) {
  button.click();
}
```
## Console
```
LOG "same:f:1"
```

# Update
```js
for (const button of document.querySelectorAll(".hold")) {
  button.click();
}
```

# Update `{"x":2,"y":2,"show":true}`

# Update
```js
for (const button of document.querySelectorAll(".cmp")) {
  button.click();
}
```
```html
<p>
  2
</p>
<button
  class="hold"
>
  hold
</button>
<button
  class="cmp"
>
  f:2
</button>
```
## Change
```
UPDATE: .cmp::text "f:1" => "f:2"
```
## Console
```
LOG "new:f:2"
```

# Update
```js
for (const button of document.querySelectorAll(".hold")) {
  button.click();
}
```

# Update `{"x":2,"y":2,"show":true}`

# Update
```js
for (const button of document.querySelectorAll(".cmp")) {
  button.click();
}
```
## Console
```
LOG "same:f:2"
```

# Render `{"show":false,"label":"a"}`
```html
<button
  class="edit"
>
  edit
</button>
```

# Update `{"show":true,"label":"a"}`
```html
<button
  class="edit"
>
  edit
</button>
<span>
  a
</span>
<p>
  a!
</p>
<button
  class="log"
>
  log
</button>
```
## Change
```
INSERT: span, p, .log
UPDATE: span::text " " => "a"
UPDATE: p::text " " => "a!"
```

# Update
```js
document.querySelector(sel).click();
```
## Console
```
LOG "a!"
```

# Update
```js
document.querySelector(sel).click();
```
```html
<button
  class="edit"
>
  edit
</button>
<span>
  a?
</span>
<p>
  a?!
</p>
<button
  class="log"
>
  log
</button>
```
## Change
```
UPDATE: span::text "a" => "a?"
UPDATE: p::text "a!" => "a?!"
```

# Render `{"show":false,"promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  static
</p>
<output>
  seen:static
</output>
<p>
  a
</p>
```
## Change
```
INSERT: p:nth-of-type(1), output, p:nth-of-type(2)
INSERT: output::text("seen:static")
UPDATE: p:nth-of-type(2)::text " " => "a"
```

# Update
```js
document.querySelector("button.swap").click();
```
```html
<button
  class="swap"
>
  swap
</button>
<p>
  static
</p>
<output>
  seen:static
</output>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p:nth-of-type(2)::text "a" => "swapped"
```

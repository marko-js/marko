# Render `{"show":false,"fail":false,"promise":{}}`
```html
<button
  class="plain"
>
  plain
</button>
```

# Update
```js
document.querySelector("button.plain").click();
```

# Update `{"show":true,"fail":true,"promise":{"value":"SECRET_server"}}`
```html
<button
  class="plain"
>
  plain
</button>
<p>
  plain
</p>
<output />
<i>
  caught
</i>
```
## Change
```
REMOVE: span
INSERT: p, output, span
UPDATE: p::text " " => "plain"
INSERT: i
```

# Update neverMounted

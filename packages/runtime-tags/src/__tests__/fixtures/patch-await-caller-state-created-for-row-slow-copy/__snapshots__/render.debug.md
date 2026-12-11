# Render `{"items":["a"],"promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a:static:a
</p>
```

# Update `{"items":["a","b"],"promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a:static:a
</p>
<p>
  ::a
</p>
```
## Change
```
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text@2 "" => "a"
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
  a:static:swapped
</p>
<p>
  ::swapped
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@9 "a" => "swapped"
UPDATE: p:nth-of-type(2)::text@2 "a" => "swapped"
```

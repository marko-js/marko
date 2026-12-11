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
  :a
</p>
<output>
  1 :a
</output>
<output />
<output>
  1 a
</output>
```
## Change
```
INSERT: p, output:nth-of-type(1), output:nth-of-type(2), output:nth-of-type(3)
UPDATE: p::text@1 "" => "a"
INSERT: output:nth-of-type(1)::text("1 :a")
INSERT: output:nth-of-type(3)::text("1 a")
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
  :swapped
</p>
<output>
  1 :a
</output>
<output />
<output>
  2 swapped
</output>
```
## Change
```
UPDATE: p::text@1 "a" => "swapped"
REMOVE: output:nth-of-type(3)::text("1 a")
INSERT: output:nth-of-type(3)::text("2 swapped")
```

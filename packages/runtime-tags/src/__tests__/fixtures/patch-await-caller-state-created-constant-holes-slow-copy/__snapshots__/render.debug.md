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
<p
  class="plain"
>
  static:a
</p>
```
## Change
```
INSERT: .plain
UPDATE: .plain[class] null => "plain"
UPDATE: .plain::text@0 "" => "static"
UPDATE: .plain::text@7 "" => "a"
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
<p
  class="plain"
>
  static:swapped
</p>
```
## Change
```
UPDATE: .plain::text@7 "a" => "swapped"
```

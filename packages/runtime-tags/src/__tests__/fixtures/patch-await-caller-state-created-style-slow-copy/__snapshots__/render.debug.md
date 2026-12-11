# Render `{"show":false,"label":"a","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"label":"b","promise":{"value":"SECRET_blue"}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  red
</p>
```
## Change
```
INSERT: .cM_0, p
UPDATE: .cM_0::text ".cM_0~*{}" => ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19slow-19copy-1btags-1bshow-19await-1amarko_0:red;}"
UPDATE: p::text " " => "red"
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
  swapped
</p>
```
## Change
```
UPDATE: .cM_0::text ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19slow-19copy-1btags-1bshow-19await-1amarko_0:red;}" => ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19slow-19copy-1btags-1bshow-19await-1amarko_0:swapped;}"
UPDATE: p::text "red" => "swapped"
```

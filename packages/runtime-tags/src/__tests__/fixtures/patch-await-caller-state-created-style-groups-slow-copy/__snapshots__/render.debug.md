# Render `{"show":false,"label":"red","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"label":"blue","promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a
</p>
```
## Change
```
INSERT: .cM_0, p
UPDATE: .cM_0::text ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19groups-19slow-19copy-1btags-1bshow-19await-1amarko_0:a;}" => ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19groups-19slow-19copy-1btags-1bshow-19await-1amarko_0:a;--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19groups-19slow-19copy-1btags-1bshow-19await-1amarko_1:blue;}"
UPDATE: .cM_0::text ".cM_0~*{}" => ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19groups-19slow-19copy-1btags-1bshow-19await-1amarko_0:a;--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19groups-19slow-19copy-1btags-1bshow-19await-1amarko_1:blue;}"
UPDATE: p::text " " => "a"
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
UPDATE: .cM_0::text ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19groups-19slow-19copy-1btags-1bshow-19await-1amarko_0:a;--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19groups-19slow-19copy-1btags-1bshow-19await-1amarko_1:blue;}" => ".cM_0~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19groups-19slow-19copy-1btags-1bshow-19await-1amarko_0:swapped;--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19created-19style-19groups-19slow-19copy-1btags-1bshow-19await-1amarko_1:blue;}"
UPDATE: p::text "a" => "swapped"
```

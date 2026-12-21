# Render `{"promise":{},"label":"L","color":"red"}`
```html
<button
  class="swap"
>
  swap
</button>
<p
  class="L"
  style="color:red"
  title="L"
>
  a
</p>
<i>
  L
</i>
<!--L-->
```

# Update `{"promise":{"value":"c"},"label":"M","color":"blue"}`
```html
<button
  class="swap"
>
  swap
</button>
<p
  class="M"
  style="color:blue"
  title="M"
>
  a
</p>
<i>
  M
</i>
<!--M-->
```
## Change
```
REMOVE: i
UPDATE: .M[class] "L" => "M"
UPDATE: .M[style] "color:red" => "color: blue;"
UPDATE: .M[title] "L" => "M"
INSERT: i
UPDATE: #comment "L" => "M"
UPDATE: .sM_1::text ".sM_1~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19server-19copy-19late-19param-19attr-1btags-1bshow-19await-1amarko_0:red;}" => ".sM_1~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19await-19caller-19state-19server-19copy-19late-19param-19attr-1btags-1bshow-19await-1amarko_0:blue;}"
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
  class="M"
  style="color:blue"
  title="M"
>
  swapped
</p>
<i>
  M
</i>
<!--M-->
```
## Change
```
UPDATE: .M::text "a" => "swapped"
```

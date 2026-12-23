# Render `{"show":true,"o":{"a":1,"b":"b","title":"t"}}`
```html
<button
  id="rename"
>
  rename
</button>
<p>
  1:x
</p>
<p>
  undefined:x
</p>
<p>
  2:y
</p>
<p>
  undefined:y
</p>
<b>
  ab1
</b>
<b>
  cd1
</b>
<p
  title="t"
>
  b
</p>
<i>
  x
</i>
<p>
  undefined
</p>
<p>
  undefined
</p>
```

# Update
```js
document.querySelector("#rename").click();
```
```html
<button
  id="rename"
>
  rename
</button>
<p>
  1:x!
</p>
<p>
  undefined:x!
</p>
<p>
  2:y!
</p>
<p>
  undefined:y!
</p>
<b>
  ab1
</b>
<b>
  cd1
</b>
<p
  title="t"
>
  b
</p>
<i>
  x!
</i>
<p>
  undefined
</p>
<p>
  undefined
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@2 "x" => "x!"
UPDATE: p:nth-of-type(2)::text@10 "x" => "x!"
UPDATE: p:nth-of-type(3)::text@2 "y" => "y!"
UPDATE: p:nth-of-type(4)::text@10 "y" => "y!"
UPDATE: i::text "x" => "x!"
```

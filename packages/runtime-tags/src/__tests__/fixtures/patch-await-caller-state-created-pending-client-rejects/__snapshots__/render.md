# Render `{"show":false,"promise":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="fail"
  disabled=""
>
  fail
</button>
<output
  id="out"
/>
```

# Update
```js
document.querySelector("button.open").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="fail"
>
  fail
</button>
<output
  id="out"
/>
```
## Change
```
UPDATE: .fail[disabled] "" => null
```

# Update `{"show":true,"promise":{}}`

# Update
```js
document.querySelector("button.fail").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="fail"
>
  fail
</button>
<output
  id="out"
/>
<em>
  no
</em>
```
## Change
```
INSERT: em
```

# Update showsThePagesCatch

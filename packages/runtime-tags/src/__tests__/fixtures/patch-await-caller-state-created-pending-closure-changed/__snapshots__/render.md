# Render `{"show":false,"label":"a","promise":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
  disabled=""
>
  settle
</button>
<button
  class="bump"
>
  c0
</button>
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
  class="settle"
>
  settle
</button>
<button
  class="bump"
>
  c0
</button>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"show":true,"label":"L","promise":{}}`

# Update
```js
document.querySelector("button.bump").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<button
  class="bump"
>
  c0+
</button>
```
## Change
```
UPDATE: .bump::text "c0" => "c0+"
```

# Update
```js
document.querySelector("button.settle").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<button
  class="bump"
>
  c0+
</button>
<p>
  L|c0+|c0+|settled
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@2 "" => "c0+"
UPDATE: p::text@6 "" => "c0+"
UPDATE: p::text@10 "" => "settled"
```

# Update
```js
document.querySelector("button.bump").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<button
  class="bump"
>
  c0++
</button>
<p>
  L|c0+|c0++|settled
</p>
```
## Change
```
UPDATE: .bump::text "c0+" => "c0++"
UPDATE: p::text@6 "c0+" => "c0++"
```

# Render `{"failA":false,"failB":false,"label":"a","promise":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle-a"
  disabled=""
>
  settle a
</button>
<button
  class="settle-b"
  disabled=""
>
  settle b
</button>
<p>
  ok
</p>
<p>
  ok
</p>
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
  class="settle-a"
>
  settle a
</button>
<button
  class="settle-b"
>
  settle b
</button>
<p>
  ok
</p>
<p>
  ok
</p>
```
## Change
```
UPDATE: .settle-a[disabled] "" => null
UPDATE: .settle-b[disabled] "" => null
```

# Update `{"failA":true,"failB":false,"label":"L","promise":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle-a"
>
  settle a
</button>
<button
  class="settle-b"
>
  settle b
</button>
<p>
  ok
</p>
```
## Change
```
REMOVE: p
```

# Update
```js
document.querySelector("button.settle-a").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle-a"
>
  settle a
</button>
<button
  class="settle-b"
>
  settle b
</button>
<i>
  L:a
</i>
<p>
  ok
</p>
```
## Change
```
INSERT: i
UPDATE: i::text@0 "" => "L"
UPDATE: i::text@2 "" => "a"
```

# Update `{"failA":true,"failB":true,"label":"M","promise":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle-a"
>
  settle a
</button>
<button
  class="settle-b"
>
  settle b
</button>
<i>
  M:a
</i>
```
## Change
```
REMOVE: p
UPDATE: i::text@0 "L" => "M"
```

# Update
```js
document.querySelector("button.settle-b").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle-a"
>
  settle a
</button>
<button
  class="settle-b"
>
  settle b
</button>
<i>
  M:a
</i>
<b>
  M:b
</b>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "M"
UPDATE: b::text@2 "" => "b"
```
## Console
```
LOG "effect" "M"
```

# Update laterBodyEffectRunsOnce

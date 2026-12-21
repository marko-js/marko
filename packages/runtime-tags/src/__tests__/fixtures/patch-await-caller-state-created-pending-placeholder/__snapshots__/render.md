# Render `{"show":false,"flag":true,"promise":"first"}`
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
```

# Update `{"show":true,"flag":true,"promise":{"value":"SECRET_server"}}`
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
wait
```
## Change
```
INSERT: em
REMOVE: em
INSERT: ::text("wait")
```

# Update abandon

# Update `{"show":true,"flag":true,"promise":{"value":"SECRET_server"}}`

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
wait
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"show":true,"flag":true,"promise":{"value":"SECRET_server"}}`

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
<em>
  ready
</em>
<button
  class="m"
>
  settled1
</button>
<u>
  settled1!
</u>
<p>
  settled1
</p>
```
## Change
```
REMOVE: ::text("wait")
INSERT: em, .m, u, p
```

# Update
```js
document.querySelector("button.m").click();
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
<em>
  ready
</em>
<button
  class="m"
>
  settled1!
</button>
<u>
  settled1!
</u>
<p>
  settled1
</p>
```
## Change
```
UPDATE: .m::text "settled1" => "settled1!"
```

# Update
```js
document.querySelector("button.open").click();
```

# Update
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
wait
```
## Change
```
REMOVE: button
REMOVE: em
REMOVE: p
REMOVE: u
INSERT: ::text("wait")
```

# Update `{"show":true,"flag":false,"promise":{}}`

# Update `{"show":true,"flag":true,"promise":{}}`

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
<em>
  ready
</em>
<button
  class="m"
>
  settled2
</button>
<u>
  settled2!
</u>
<p>
  settled2
</p>
```
## Change
```
REMOVE: ::text("wait")
INSERT: em, .m, u, p
```

# Update
```js
document.querySelector("button.m").click();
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
<em>
  ready
</em>
<button
  class="m"
>
  settled2!
</button>
<u>
  settled2!
</u>
<p>
  settled2
</p>
```
## Change
```
UPDATE: .m::text "settled2" => "settled2!"
```

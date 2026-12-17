# Render
```html
<button
  class="first"
>
  first:0
</button>
<button
  class="tick"
>
  update
</button>
<button
  class="hide"
>
  hide
</button>
loading
```

# Update
```html
<button
  class="first"
>
  first:0
</button>
<button
  class="tick"
>
  update
</button>
<button
  class="hide"
>
  hide
</button>
loading
<button
  class="streamed"
>
  streamed:0
</button>
```
## Change
```
INSERT: .streamed
INSERT: .streamed::text("streamed:")
INSERT: .streamed::text("0")
```

# Update
```js
document.querySelector(".tick").click();
```

# Update
```js
document.querySelector(".hide").click();
```
```html
<button
  class="first"
>
  first:0
</button>
<button
  class="tick"
>
  update
</button>
<button
  class="hide"
>
  hide
</button>
<button
  class="streamed"
>
  streamed:0
</button>
```
## Change
```
REMOVE: ::text("loading")
```

# Update assertChannelDrained

# Update
```js
document.querySelector(".streamed").click();
```
```html
<button
  class="first"
>
  first:0
</button>
<button
  class="tick"
>
  update
</button>
<button
  class="hide"
>
  hide
</button>
<button
  class="streamed"
>
  streamed:2
</button>
```
## Change
```
UPDATE: .streamed::text@9 "0" => "2"
```

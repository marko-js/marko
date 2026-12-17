# Render

# Update
```html
<button
  class="first"
>
  first:0
</button>
<input
  class="first-input"
  value="ok"
/>
<button
  class="held"
>
  held:0
</button>
<input
  class="held-input"
  value="ok"
/>
```
## Change
```
INSERT: .first, .first-input
INSERT: .held, .held-input
```

# Update
```html
<button
  class="first"
>
  first:0
</button>
<input
  class="first-input"
  value="ok"
/>
loading
```
## Change
```
REMOVE: button
REMOVE: input
INSERT: ::text("loading")
```

# Update
```html
<button
  class="first"
>
  first:0
</button>
<input
  class="first-input"
  value="ok"
/>
loading
<button
  class="streamed"
>
  streamed:0
</button>
<input
  class="streamed-input"
  value="ok"
/>
```
## Change
```
INSERT: .streamed, .streamed-input
```

# Update
```html
<button
  class="first"
>
  first:0
</button>
<input
  class="first-input"
  value="ok"
/>
<button
  class="held"
>
  held:0
</button>
<input
  class="held-input"
  value="ok"
/>
done
<button
  class="streamed"
>
  streamed:0
</button>
<input
  class="streamed-input"
  value="ok"
/>
```
## Change
```
REMOVE: ::text("loading")
INSERT: .held, .held-input, ::text("done")
```

# Update
```js
document.querySelector(".held").click();
```
```html
<button
  class="first"
>
  first:0
</button>
<input
  class="first-input"
  value="ok"
/>
<button
  class="held"
>
  held:1
</button>
<input
  class="held-input"
  value="ok"
/>
done
<button
  class="streamed"
>
  streamed:0
</button>
<input
  class="streamed-input"
  value="ok"
/>
```
## Change
```
UPDATE: .held::text@5 "0" => "1"
```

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
<input
  class="first-input"
  value="ok"
/>
<button
  class="held"
>
  held:1
</button>
<input
  class="held-input"
  value="ok"
/>
done
<button
  class="streamed"
>
  streamed:2
</button>
<input
  class="streamed-input"
  value="ok"
/>
```
## Change
```
UPDATE: .streamed::text@9 "0" => "2"
```

# Update assertInvalidInputReverted

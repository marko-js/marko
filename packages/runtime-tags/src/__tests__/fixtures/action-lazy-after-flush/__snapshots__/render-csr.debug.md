# Render
```html
<button
  class="open"
>
  open
</button>
<button
  class="bump"
>
  0
</button>
```

# Update
```js
document.querySelector("button.bump").click();
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<button
  class="open"
>
  open
</button>
<button
  class="bump"
>
  1
</button>
```
## Change
```
UPDATE: .bump::text "0" => "1"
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
  open
</button>
<button
  class="bump"
>
  1
</button>
<button
  class="go"
>
  idle
</button>
```
## Change
```
INSERT: .go
```

# Update
```js
document.querySelector("button.bump").click();
await Promise.resolve();
document.querySelector("button.go").click();
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<button
  class="open"
>
  open
</button>
<button
  class="bump"
>
  2
</button>
<button
  class="go"
>
  idle
</button>
```
## Change
```
UPDATE: .bump::text "1" => "2"
UPDATE: .go::text "idle" => "idle"
UPDATE: .go::text "pending" => "idle"
```

# Update
```js
document.querySelector("button.bump").click();
await new Promise(document.defaultView.requestAnimationFrame);
const go = document.querySelector("button.go");
go.click();
// The trailing flush's task ran: it left the act's render to the frame.
await new Promise(setImmediate);
assert.equal(go.textContent, "idle");
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<button
  class="open"
>
  open
</button>
<button
  class="bump"
>
  3
</button>
<button
  class="go"
>
  idle
</button>
```
## Change
```
UPDATE: .bump::text "2" => "3"
UPDATE: .go::text "idle" => "idle"
UPDATE: .go::text "pending" => "idle"
```

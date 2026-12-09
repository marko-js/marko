# Render `{"messages":[]}`
```html
<ul />
<button
  class="open"
>
  Write
</button>
```

# Update
```js
document.querySelector(".open").click();
```
```html
<ul />
<form
  method="post"
>
  <textarea
    name="text"
  />
  <button>
    Send
  </button>
</form>
<button
  class="open"
>
  Write
</button>
```
## Change
```
INSERT: form
```

# Update
```js
const el = document.querySelector("textarea");
el.value = "hello";
el.dispatchEvent(new document.defaultView.Event("input", { bubbles: true }));
```

# Update `{"messages":[{"id":1,"text":"hello"}]}`
```html
<ul>
  <li>
    hello
  </li>
</ul>
<form
  method="post"
>
  <textarea
    name="text"
  >
    hello
  </textarea>
  <button>
    Send
  </button>
</form>
<button
  class="open"
>
  Write
</button>
```
## Change
```
INSERT: ul > li
UPDATE: ul > li::text " " => "hello"
```

# Update assertSent

# Render
```html
<form>
  <textarea
    name="text"
  />
  <button
    disabled=""
  >
    Send
  </button>
</form>
<p />
```

# Update
```js
const el = document.querySelector("textarea");
el.value = "hello";
el.dispatchEvent(new document.defaultView.Event("input", { bubbles: true }));
```
```html
<form>
  <textarea
    name="text"
  >
    hello
  </textarea>
  <button>
    Send
  </button>
</form>
<p>
  hello
</p>
```
## Change
```
UPDATE: form > button[disabled] "" => null
UPDATE: p::text "" => "hello"
```

# Update assertComposer

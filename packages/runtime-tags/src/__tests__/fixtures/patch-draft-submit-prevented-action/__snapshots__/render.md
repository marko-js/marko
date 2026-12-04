# Render `{"msg":"src"}`
```html
<form
  action="/send"
  method="POST"
>
  <input
    name="msg"
    value="src"
  />
</form>
<p>
  src
</p>
<a
  href="/x"
>
  link
</a>
```

# Update
```js
const el = document.querySelector("input");
el.value = "hello";
el.dispatchEvent(new document.defaultView.Event("input", { bubbles: true }));
```
```html
<form
  action="/send"
  method="POST"
>
  <input
    default-value="src"
    name="msg"
    value="hello"
  />
</form>
<p>
  hello
</p>
<a
  href="/x"
>
  link
</a>
```
## Change
```
UPDATE: p::text "src" => "hello"
```

# Update
```js
document.querySelector("form").requestSubmit();
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<form
  action="/send"
  method="POST"
>
  <input
    default-value="src"
    name="msg"
  />
</form>
<p />
<a
  href="/x"
>
  link
</a>
```
## Change
```
UPDATE: p::text "hello" => ""
```

# Update
```js
(document.defaultView).settle();
await new Promise(setImmediate);
```
```html
<form
  action="/send"
  method="POST"
>
  <input
    name="msg"
    value="src"
  />
</form>
<p>
  src
</p>
<a
  href="/x"
>
  link
</a>
```
## Change
```
UPDATE: p::text "" => "src"
```

# Update
```js
document.querySelector("a").click();
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<form
  action="/send"
  method="POST"
>
  <input
    name="msg"
    value="src"
  />
</form>
<p>
  src
</p>
<a
  href="/x"
>
  link
</a>
```
## Change
```
UPDATE: p::text "linked" => "src"
UPDATE: p::text "src" => "src"
```

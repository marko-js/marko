# Render `{"thread":{}}`
```html
<form
  action="/chat"
  method="POST"
>
  <input
    name="msg"
  />
  <button>
    Send
  </button>
</form>
<ul>
  t1
</ul>
```

# Update
```js
const input = document.querySelector("input");
input.value = text;
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"flash":{"values":{"msg":"hello"},"issues":{"msg":"too short"}},"thread":{}}`
```html
<form
  action="/chat"
  method="POST"
>
  <input
    name="msg"
    value="hello"
  />
  <button
    disabled=""
  >
    Send
  </button>
  <p>
    too short
  </p>
</form>
<ul>
  t1
</ul>
```
## Change
```
UPDATE: form > input[value] null => "hello"
UPDATE: form > button[disabled] null => ""
INSERT: form > p
```

# Update assertShown
```html
<form
  action="/chat"
  method="POST"
>
  <input
    name="msg"
    value="hello"
  />
  <button>
    Send
  </button>
  <p>
    too short
  </p>
</form>
<ul>
  t1
</ul>
```
## Change
```
UPDATE: form > button[disabled] "" => null
```

# Update
```js
const input = document.querySelector("input");
input.value = text;
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"thread":{"value":"t2"}}`
```html
<form
  action="/chat"
  method="POST"
>
  <input
    name="msg"
    value="hello there"
  />
  <button
    disabled=""
  >
    Send
  </button>
</form>
<ul>
  t2
</ul>
```
## Change
```
REMOVE: form > p
UPDATE: form > input[value] "hello" => ""
UPDATE: form > button[disabled] null => ""
UPDATE: ul::text "t1" => "t2"
```

# Update assertShown
```html
<form
  action="/chat"
  method="POST"
>
  <input
    name="msg"
  />
  <button>
    Send
  </button>
</form>
<ul>
  t2
</ul>
```
## Change
```
UPDATE: form > button[disabled] "" => null
```

# Update
```js
const input = document.querySelector("input");
input.value = text;
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```

# Update `{"thread":{"value":"t3"}}`
```html
<form
  action="/chat"
  method="POST"
>
  <input
    name="msg"
    value="unsent"
  />
  <button
    disabled=""
  >
    Send
  </button>
</form>
<ul>
  t2
</ul>
```
## Change
```
UPDATE: form > button[disabled] null => ""
```

# Update abandon

# Update `{"thread":{"value":"t3"}}`
```html
<form
  action="/chat"
  method="POST"
>
  <input
    name="msg"
    value="unsent"
  />
  <button>
    Send
  </button>
</form>
<ul>
  t2
</ul>
```
## Change
```
UPDATE: form > button[disabled] "" => null
```

# Update assertShown

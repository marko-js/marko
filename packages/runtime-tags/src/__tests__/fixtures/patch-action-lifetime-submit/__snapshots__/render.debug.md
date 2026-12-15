# Render
```html
<form
  action="/send"
  method="POST"
>
  <button>
    send
  </button>
</form>
```

# Update
```html
<form
  action="/send"
  method="POST"
>
  <button>
    sending
  </button>
</form>
```
## Change
```
UPDATE: form > button::text "send" => "sending"
```

# Update assertSending

# Update
```js
(document.defaultView).settleReceipt("ok");
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<form
  action="/send"
  method="POST"
>
  <button>
    send
  </button>
</form>
<i>
  ok
</i>
```
## Change
```
UPDATE: form > button::text "sending" => "send"
INSERT: i
UPDATE: i::text " " => "ok"
```

# Update assertSent

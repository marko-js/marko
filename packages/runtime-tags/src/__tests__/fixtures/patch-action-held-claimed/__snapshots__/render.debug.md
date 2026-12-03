# Render `{"msg":"hello"}`
```html
<a
  href="/next"
>
  send
</a>
<p>
  hello
</p>
```

# Update
```js
document.querySelector("a").click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<a
  href="/next"
>
  sending
</a>
<p />
```
## Change
```
UPDATE: a::text "send" => "sending"
UPDATE: p::text "hello" => ""
```

# Update `{"msg":"echo"}`

# Update assertAnswered
```html
<a
  href="/next"
>
  send
</a>
<p>
  echo
</p>
```
## Change
```
UPDATE: a::text "sending" => "send"
UPDATE: p::text "" => "echo"
```

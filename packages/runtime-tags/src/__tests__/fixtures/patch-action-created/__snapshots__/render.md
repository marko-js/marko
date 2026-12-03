# Render `{"show":false,"msg":"hello"}`

# Update `{"show":true,"msg":"hello"}`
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
## Change
```
INSERT: a
INSERT: p
```

# Update `{"show":true,"msg":"echo"}`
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

# Update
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

# Update assertAnswered

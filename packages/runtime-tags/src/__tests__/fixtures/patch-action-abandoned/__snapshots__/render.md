# Render `{"msg":"hello","wait":{}}`
```html
<a
  href="/next"
>
  send
</a>
<p>
  hello
</p>
<b>
  a
</b>
```

# Update `{"msg":"hello","wait":{"value":"b"}}`
```html
<a
  href="/next"
>
  sending
</a>
<p />
<b>
  a
</b>
```
## Change
```
UPDATE: a::text "send" => "sending"
UPDATE: p::text "hello" => ""
```

# Update abandon

# Update `{"msg":"hello","wait":{"value":"b"}}`
```html
<a
  href="/next"
>
  send
</a>
<p>
  hello
</p>
<b>
  a
</b>
```
## Change
```
UPDATE: a::text "sending" => "send"
UPDATE: p::text "" => "hello"
```

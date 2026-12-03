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
<i>
  loading
</i>
```
## Change
```
REMOVE: b
UPDATE: a::text "send" => "sending"
UPDATE: p::text "hello" => ""
INSERT: i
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
<i>
  loading
</i>
```
## Change
```
UPDATE: a::text "sending" => "send"
UPDATE: p::text "" => "hello"
```

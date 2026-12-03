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

# Update supersede

# Update `{"msg":"hello","wait":{"value":"b"}}`

# Update `{"msg":"echo","wait":{}}`
```html
<a
  href="/next"
>
  sending
</a>
<p />
<b>
  c
</b>
```
## Change
```
REMOVE: i
INSERT: b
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
<b>
  c
</b>
```
## Change
```
UPDATE: a::text "sending" => "send"
UPDATE: p::text "" => "echo"
```

# Update assertAnswered

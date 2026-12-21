# Render `{"label":"a","$global":{"cspNonce":"doc"}}`
```html
<p>
  a
</p>
```

# Update `{"label":"b"}`
```html
<p>
  b
</p>
```
## Change
```
UPDATE: p::text "a" => "b"
```

# Update `{"patchResponse":{"frames":1},"expect":["commit","fail"],"refuseScripts":true}`
## Console
```
WARN "A patch flush's script did not run. If this page's Content Security Policy blocked it, its script-src must allow the document's nonce, $global.cspNonce (\"doc\")."
ERROR TypeError: script.f is not a function
WARN "A patch rejected: a flush did not apply."
```

# Update `{"label":"c"}`
```html
<p>
  c
</p>
```
## Change
```
UPDATE: p::text "b" => "c"
```

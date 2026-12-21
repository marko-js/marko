# Render `{"title":"a","value":{}}`
```html
<output>
  {"t":"a"}
</output>
<p>
  v1
</p>
```
## Console
```
LOG "run" "{\"t\":\"a\"}"
```

# Update `{"title":"b","value":{"value":"v2"}}`
```html
<output>
  {"t":"b"}
</output>
```
## Change
```
REMOVE: p
REMOVE: output::text("{\"t\":\"a\"}")
INSERT: output::text("{\"t\":\"b\"}")
```
## Console
```
LOG "run" "{\"t\":\"b\"}"
```

# Update
```js

```

# Update `{"title":"b","value":{"value":"v2"}}`
```html
<output>
  {"t":"b"}
</output>
<p>
  v2
</p>
```
## Change
```
INSERT: p
```

# Render `{"show":false,"label":"a"}`

# Update `{"show":true,"label":"b"}`
```html
<pre>
  run:1;
</pre>
<p>
  probe
</p>
```
## Change
```
UPDATE: body[data-seen] null => "b:b"
INSERT: pre, p
INSERT: pre::text("run:1;")
```

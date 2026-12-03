# Render `{"wait":{}}`
```html
<a
  href="/next"
>
  idle
</a>
<b>
  a
</b>
```

# Update `{"wait":{"value":"b"}}`
```html
<a
  href="/next"
>
  going
</a>
<i>
  loading
</i>
```
## Change
```
REMOVE: b
UPDATE: a::text "idle" => "going"
INSERT: i
```

# Update
```js
await new Promise(document.defaultView.requestAnimationFrame);
assert.equal(document.querySelector("a").textContent, "going");
```

# Update `{"wait":{"value":"b"}}`
```html
<a
  href="/next"
>
  going
</a>
<b>
  b
</b>
```
## Change
```
REMOVE: i
INSERT: b
```

# Update assertIdle
```html
<a
  href="/next"
>
  idle
</a>
<b>
  b
</b>
```
## Change
```
UPDATE: a::text "going" => "idle"
```

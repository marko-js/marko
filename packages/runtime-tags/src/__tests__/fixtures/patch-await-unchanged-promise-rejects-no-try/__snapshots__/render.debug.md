# Render `{"title":"a"}`
```html
<h1>
  a
</h1>
```

# Update
```js
seen.length = 0;
process.on("unhandledRejection", record);
globalThis.__AWAIT_FAILS__ = true;
```

# Update
```html
<h1>
  a
</h1>
<p>
  ok
</p>
```
## Change
```
INSERT: p
INSERT: p::text("ok")
```

# Update `{"title":"b"}`
```html
<h1>
  b
</h1>
<p>
  ok
</p>
```
## Change
```
UPDATE: h1::text "a" => "b"
```

## Patch rejected (navigate)

# Update
```js
process.off("unhandledRejection", record);
globalThis.__AWAIT_FAILS__ = false;
assert.deepEqual(seen, []);
```

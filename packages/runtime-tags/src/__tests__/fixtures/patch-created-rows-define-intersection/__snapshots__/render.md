# Render `{"x":"a","items":[{"id":"p"}]}`
```html
<button>
  +
</button>
<i>
  pa:0
</i>
```

# Update `{"x":"b","items":[{"id":"p"},{"id":"q"}]}`
```html
<button>
  +
</button>
<i>
  pb:0
</i>
<i>
  qb:0
</i>
```
## Change
```
UPDATE: i:nth-of-type(1)::text "pa:0" => "pb:0"
INSERT: i:nth-of-type(2)
UPDATE: i:nth-of-type(2)::text " " => "qb:0"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  +
</button>
<i>
  pb:1
</i>
<i>
  qb:1
</i>
```
## Change
```
UPDATE: i:nth-of-type(1)::text "pb:0" => "pb:1"
UPDATE: i:nth-of-type(2)::text "qb:0" => "qb:1"
```

# Update `{"x":"c","items":[{"id":"p"},{"id":"q"}]}`
```html
<button>
  +
</button>
<i>
  pc:1
</i>
<i>
  qc:1
</i>
```
## Change
```
UPDATE: i:nth-of-type(1)::text "pb:1" => "pc:1"
UPDATE: i:nth-of-type(2)::text "qb:1" => "qc:1"
```

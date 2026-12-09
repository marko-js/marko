# Render `{"show":false,"start":1,"label":"a"}`
```html
<div />
```

# Update `{"show":true,"start":2,"label":"b"}`
```html
<div>
  <p>
    2.0:2.00:b
  </p>
  <button
    class="k"
  >
    k
  </button>
  <button
    class="inc"
  >
    inc
  </button>
</div>
```
## Change
```
INSERT: div > p, .k, .inc
```

# Update `{"show":true,"start":3,"label":"c"}`
```html
<div>
  <p>
    2.0:2.00:c
  </p>
  <button
    class="k"
  >
    k
  </button>
  <button
    class="inc"
  >
    inc
  </button>
</div>
```
## Change
```
UPDATE: div > p::text@9 "b" => "c"
```

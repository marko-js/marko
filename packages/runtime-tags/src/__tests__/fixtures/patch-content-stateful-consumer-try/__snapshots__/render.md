# Render `{"fail":false,"x":"one"}`
```html
<button>
  toggle
</button>
<div>
  <p>
    one
  </p>
</div>
```

# Update `{"fail":true,"x":"two"}`
```html
<button>
  toggle
</button>
<div>
  <b>
    boom two
  </b>
</div>
```
## Change
```
REMOVE: div > p
INSERT: div > b
```

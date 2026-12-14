# Render `{"tag":"div","a":"x"}`
```html
<button>
  0
</button>
<div>
  X
</div>
```

# Update `{"tag":"section","a":"y"}`
```html
<button>
  0
</button>
<section>
  Y
</section>
```
## Change
```
REMOVE: div
INSERT: section
UPDATE: section::text " " => "Y"
```

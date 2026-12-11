# Render
```html
<main>
  <span>
    loading
  </span>
</main>
```

# Update
```html
<main>
  <span>
    fast
  </span>
</main>
```
## Change
```
REMOVE: main > span
INSERT: main > span
INSERT: main > span::text("fast")
```

# Update
```html
<main>
  <span>
    fast
  </span>
  <p
    class="slow"
  >
    slow
  </p>
</main>
<footer>
  end
</footer>
```
## Change
```
INSERT: .slow
INSERT: .slow::text("slow")
INSERT: footer
INSERT: footer::text("end")
```

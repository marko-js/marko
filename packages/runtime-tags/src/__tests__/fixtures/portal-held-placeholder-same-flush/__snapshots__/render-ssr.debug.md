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
REMOVE: main > span
INSERT: main > span
INSERT: main > span::text("fast")
INSERT: .slow
INSERT: .slow::text("slow")
INSERT: footer
INSERT: footer::text("end")
```

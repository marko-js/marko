# Render
```html
<main>
  <span>
    loading fast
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
<div
  class="modal"
>
  fast
</div>
```
## Change
```
INSERT: .slow
INSERT: .slow::text("slow")
INSERT: footer
INSERT: footer::text("end")
INSERT: .modal
INSERT: .modal::text("fast")
```

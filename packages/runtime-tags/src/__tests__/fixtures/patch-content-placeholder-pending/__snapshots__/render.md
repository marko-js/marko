# Render `{"promise":{},"note":"x"}`
```html
<main>
  <section>
    <span>
      done
    </span>
  </section>
</main>
```

# Update `{"promise":{},"note":"y"}`
```html
<main>
  <section>
    <span>
      done
    </span>
  </section>
</main>
```
## Change
```
INSERT: main > section > em
REMOVE: main > section > em
REMOVE: main > section > span
INSERT: main > section > span
UPDATE: em::text " " => "y"
```

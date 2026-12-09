# Render `{"show":false,"note":"a"}`
```html
<main>
  <section />
</main>
```

# Update `{"show":true,"note":"b"}`
```html
<main>
  <section>
    <h2
      class="title on"
      style="color:red;display:block"
    >
      b
    </h2>
  </section>
</main>
```
## Change
```
INSERT: .title.on
```

# Update `{"show":true,"note":"c"}`
```html
<main>
  <section>
    <h2
      class="title on"
      style="color:red;display:block"
    >
      c
    </h2>
  </section>
</main>
```
## Change
```
UPDATE: .title.on::text "b" => "c"
```

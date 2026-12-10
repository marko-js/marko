# Render `{"show":false,"note":"x","inner":"div"}`
```html
<main />
```

# Update `{"show":true,"note":"x","inner":"div"}`
```html
<main>
  <section>
    <p>
      x
    </p>
    <div />
  </section>
</main>
```
## Change
```
INSERT: main > section
```

# Update `{"show":true,"note":"y","inner":"div"}`
```html
<main>
  <section>
    <p>
      y
    </p>
    <div />
  </section>
</main>
```
## Change
```
UPDATE: main > section > p::text "x" => "y"
```

# Update `{"show":true,"note":"y","inner":"span"}`
```html
<main>
  <section>
    <p>
      y
    </p>
    <span />
  </section>
</main>
```
## Change
```
REMOVE: main > section > div
INSERT: main > section > span
```

# Update `{"show":true,"note":"z","inner":"em"}`
```html
<main>
  <section>
    <p>
      z
    </p>
    <em />
  </section>
</main>
```
## Change
```
REMOVE: main > section > span
UPDATE: main > section > p::text "y" => "z"
INSERT: main > section > em
```

# Update `{"show":true,"note":"z"}`
```html
<main>
  <section>
    <p>
      z
    </p>
  </section>
</main>
```
## Change
```
REMOVE: main > section > em
```

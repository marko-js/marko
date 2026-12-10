# Render `{"inner":false,"outer":false,"label":"a"}`
```html
<main />
```

# Update `{"inner":true,"outer":false,"label":"a"}`
```html
<main>
  <button
    class="inner"
  >
    a:9:0
  </button>
</main>
```
## Change
```
INSERT: .inner
```

# Update `{"inner":true,"outer":true,"label":"a"}`
```html
<main>
  <button
    class="inner"
  >
    a:9:0
  </button>
  <section>
    <button
      class="outer"
    >
      0
    </button>
    <button
      class="inner"
    >
      a::0
    </button>
  </section>
</main>
```
## Change
```
INSERT: main > section
```

# Update
```html
<main>
  <button
    class="inner"
  >
    a:9:0
  </button>
  <section>
    <button
      class="outer"
    >
      0
    </button>
    <button
      class="inner"
    >
      a:0:0
    </button>
  </section>
</main>
```
## Change
```
UPDATE: main > section > button:nth-of-type(2)::text@2 "" => "0"
```

# Update `{"inner":true,"outer":true,"label":"b"}`
```html
<main>
  <button
    class="inner"
  >
    b:9:0
  </button>
  <section>
    <button
      class="outer"
    >
      0
    </button>
    <button
      class="inner"
    >
      b:0:0
    </button>
  </section>
</main>
```
## Change
```
UPDATE: main > button::text@0 "a" => "b"
UPDATE: main > section > button:nth-of-type(2)::text@0 "a" => "b"
```

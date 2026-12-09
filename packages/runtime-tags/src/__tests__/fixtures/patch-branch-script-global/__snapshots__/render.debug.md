# Render `{"show":true,"$global":{"brand":"Marko","serializedGlobals":["brand"]}}`
```html
<main
  data-log="[Marko]"
>
  <h1>
    Marko
  </h1>
  <p>
    promo
  </p>
</main>
```

# Update `{"show":false,"$global":{"brand":"Marko","serializedGlobals":["brand"]}}`
```html
<main
  data-log="[Marko]"
>
  <h1>
    Marko
  </h1>
</main>
```
## Change
```
REMOVE: main > p
```

# Update `{"show":true,"$global":{"brand":"Fresh","serializedGlobals":["brand"]}}`
```html
<main
  data-log="[Marko][Fresh]"
>
  <h1>
    Fresh
  </h1>
  <p>
    promo
  </p>
</main>
```
## Change
```
UPDATE: main[data-log] "[Marko]" => "[Marko][Fresh]"
UPDATE: main > h1::text "Marko" => "Fresh"
INSERT: main > p
```

# Update `{"show":true,"$global":{"brand":"Patch","serializedGlobals":["brand"]}}`
```html
<main
  data-log="[Marko][Fresh][Patch]"
>
  <h1>
    Patch
  </h1>
  <p>
    promo
  </p>
</main>
```
## Change
```
UPDATE: main[data-log] "[Marko][Fresh]" => "[Marko][Fresh][Patch]"
UPDATE: main > h1::text "Fresh" => "Patch"
```

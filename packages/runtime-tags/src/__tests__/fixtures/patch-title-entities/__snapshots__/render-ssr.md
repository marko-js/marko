# Render `{"title":"Cart","body":"a"}`
```html
<main>
  a
</main>
```

# Update `{"title":"Search","body":"b"}`
```html
<main>
  b
</main>
```
## Change
```
UPDATE: #document > html > head > title::text "Cart & more <3" => "Search & more <3"
UPDATE: main::text "a" => "b"
```

# Render `{"msg":"home","$global":{"meta":{}}}`
```html
<main>
  home
</main>
<footer>
  foot
</footer>
<p>
  home
</p>
```

# Update `{"msg":"docs","$global":{"meta":{"headings":true}}}`
```html
<a
  href="#main"
  title="docs"
>
  Skip to content
</a>
<main>
  docs
</main>
<footer>
  foot
</footer>
<p>
  docs
</p>
```
## Change
```
INSERT: a
UPDATE: a[title] null => "docs"
UPDATE: main::text "home" => "docs"
REMOVE: p::text("home")
INSERT: p::text("docs")
```

# Update `{"msg":"bare","$global":{"meta":{"headings":true,"hideFooter":true}}}`
```html
<a
  href="#main"
  title="bare"
>
  Skip to content
</a>
<main>
  bare
</main>
```
## Change
```
REMOVE: footer
REMOVE: p
UPDATE: a[title] "docs" => "bare"
UPDATE: main::text "docs" => "bare"
```

# Update `{"msg":"home","$global":{"meta":{}}}`
```html
<main>
  home
</main>
<footer>
  foot
</footer>
<p>
  home
</p>
```
## Change
```
REMOVE: a
UPDATE: main::text "bare" => "home"
INSERT: footer, p
INSERT: p::text("home")
```

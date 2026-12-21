# Render `{"user":{}}`
```html
<button>
  toggle
</button>
<p
  title="Dr"
>
  Ann:title+a
</p>
```

# Update `{"user":{}}`
```html
<button>
  toggle
</button>
<p
  title="Mx"
>
  Bob:title+b
</p>
```
## Change
```
UPDATE: p[title] "Dr" => "Mx"
UPDATE: p::text "Ann:title+a" => "Bob:title+b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: p
```

# Update `{"user":{}}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<p
  title="Prof"
>
  Cy:title+c
</p>
```
## Change
```
INSERT: p
UPDATE: p[title] null => "Prof"
UPDATE: p::text " " => "Cy:title+c"
```

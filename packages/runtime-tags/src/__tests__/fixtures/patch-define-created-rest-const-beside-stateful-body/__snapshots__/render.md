# Render `{"show":false,"open":true,"label":"a"}`
```html
<em
  title="a!"
>
  title
</em>
<button>
  toggle
</button>
```

# Update `{"show":true,"open":true,"label":"b"}`
```html
<em
  title="x"
>
  title
</em>
<em
  title="b!"
>
  title
</em>
<button>
  toggle
</button>
```
## Change
```
INSERT: em:nth-of-type(1)
UPDATE: em:nth-of-type(2)[title] "a!" => "b!"
```

# Update
```js
document.querySelector("button").click();
```
```html
<em
  title="x"
>
  title
</em>
<button>
  toggle
</button>
```
## Change
```
REMOVE: em
```

# Update `{"show":true,"open":true,"label":"c"}`

# Update `{"show":false,"open":true,"label":"d"}`
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: em
```

# Update `{"show":true,"open":true,"label":"e"}`
```html
<em
  title="x"
>
  title
</em>
<button>
  toggle
</button>
```
## Change
```
INSERT: em
```

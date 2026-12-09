# Render `{"title":"a"}`
```html
<output
  data-kind="function"
>
  la
</output>
<button>
  toggle
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<output
  data-kind="function"
>
  Ua
</output>
<button>
  toggle
</button>
```
## Change
```
UPDATE: output[data-kind] "function" => "function"
UPDATE: output::text "la" => "Ua"
```

# Update `{"title":"b"}`
```html
<output
  data-kind="function"
>
  Ub
</output>
<button>
  toggle
</button>
```
## Change
```
UPDATE: output[data-kind] "function" => "function"
UPDATE: output::text "Ua" => "Ub"
```

# Update
```js
document.querySelector("button").click();
```
```html
<output
  data-kind="function"
>
  lb
</output>
<button>
  toggle
</button>
```
## Change
```
UPDATE: output[data-kind] "function" => "function"
UPDATE: output::text "Ub" => "lb"
```

# Update `{"title":"c"}`
```html
<output
  data-kind="function"
>
  lc
</output>
<button>
  toggle
</button>
```
## Change
```
UPDATE: output[data-kind] "function" => "function"
UPDATE: output::text "lb" => "lc"
```

# Update `{"title":"c"}`

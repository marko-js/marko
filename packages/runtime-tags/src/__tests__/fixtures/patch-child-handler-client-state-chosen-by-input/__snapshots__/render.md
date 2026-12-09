# Render `{"mode":"a"}`
```html
<output>
  0
</output>
<button>
  pick
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<output>
  1
</output>
<button>
  pick
</button>
```
## Change
```
UPDATE: output::text "0" => "1"
```

# Update `{"mode":"b"}`

# Update
```js
document.querySelector("button").click();
```
```html
<output>
  11
</output>
<button>
  pick
</button>
```
## Change
```
UPDATE: output::text "1" => "11"
```

# Update `{"mode":"a"}`

# Update
```js
document.querySelector("button").click();
```
```html
<output>
  12
</output>
<button>
  pick
</button>
```
## Change
```
UPDATE: output::text "11" => "12"
```

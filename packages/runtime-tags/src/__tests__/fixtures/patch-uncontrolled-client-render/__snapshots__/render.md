# Render `{"q":"a"}`
```html
<button>
  more
</button>
<input
  value="a0"
/>
```

# Update `{"q":"b"}`
```html
<button>
  more
</button>
<input
  default-value="b0"
  value="a0"
/>
```
## Change
```
UPDATE: input[value] "a0" => "b0"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  more
</button>
<input
  default-value="b1"
  value="a0"
/>
```
## Change
```
UPDATE: input[value] "b0" => "b1"
```

# Render `{"show":false}`
```html
<button
  class="reset"
>
  Reset
</button>
```

# Update
```js
document.querySelector(".reset").click();
```

# Update `{"show":true,"quantity":1}`
```html
<button
  class="reset"
>
  Reset
</button>
<button
  class="set"
>
  Set
</button>
<output>
  1
</output>
<button
  class="set"
>
  Set
</button>
<output>
  0
</output>
```
## Change
```
INSERT: button:nth-of-type(2), output:nth-of-type(1), button:nth-of-type(3), output:nth-of-type(2)
UPDATE: output:nth-of-type(2)::text " " => "0"
```

# Update
```js
document.querySelectorAll(".set")[0].click();
```
```html
<button
  class="reset"
>
  Reset
</button>
<button
  class="set"
>
  Set
</button>
<output>
  2
</output>
<button
  class="set"
>
  Set
</button>
<output>
  0
</output>
```
## Change
```
UPDATE: output:nth-of-type(1)::text "1" => "2"
```

# Update
```js
document.querySelectorAll(".set")[1].click();
```
```html
<button
  class="reset"
>
  Reset
</button>
<button
  class="set"
>
  Set
</button>
<output>
  2
</output>
<button
  class="set"
>
  Set
</button>
<output>
  2
</output>
```
## Change
```
UPDATE: output:nth-of-type(2)::text "0" => "2"
```

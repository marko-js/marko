# Render `{"show":false,"a":"x","b":1}`
```html
<button
  class="bump"
>
  bump
</button>
```

# Update `{"show":true,"a":"y","b":2}`
```html
<button
  class="bump"
>
  bump
</button>
<span>
  y2
</span>
<button
  class="log"
>
  log
</button>
<span>
  s2
</span>
<button
  class="log"
>
  log
</button>
```
## Change
```
INSERT: span:nth-of-type(1), button:nth-of-type(2)
INSERT: span:nth-of-type(2), button:nth-of-type(3)
UPDATE: span:nth-of-type(2)::text " " => "s2"
```

# Update
```js
for (const button of document.querySelectorAll(".log")) {
  button.click();
}
```
## Console
```
LOG "y"
LOG "s"
```

# Update
```js
document.querySelector(".bump").click();
```
```html
<button
  class="bump"
>
  bump
</button>
<span>
  y2
</span>
<button
  class="log"
>
  log
</button>
<span>
  s!2
</span>
<button
  class="log"
>
  log
</button>
```
## Change
```
UPDATE: span:nth-of-type(2)::text "s2" => "s!2"
```

# Update
```js
for (const button of document.querySelectorAll(".log")) {
  button.click();
}
```
## Console
```
LOG "y"
LOG "s!"
```

# Update `{"show":true,"a":"z","b":3}`
```html
<button
  class="bump"
>
  bump
</button>
<span>
  z3
</span>
<button
  class="log"
>
  log
</button>
<span>
  s!3
</span>
<button
  class="log"
>
  log
</button>
```
## Change
```
UPDATE: span:nth-of-type(1)::text "y2" => "z3"
UPDATE: span:nth-of-type(2)::text "s!2" => "s!3"
```

# Update
```js
for (const button of document.querySelectorAll(".log")) {
  button.click();
}
```
## Console
```
LOG "z"
LOG "s!"
```

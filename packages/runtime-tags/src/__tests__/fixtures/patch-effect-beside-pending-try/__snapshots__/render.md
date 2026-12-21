# Render `{"title":"a"}`
```html
<button
  id="toggle"
>
  toggle
</button>
<button
  id="pend"
>
  pend
</button>
<button
  id="settle"
>
  settle
</button>
```
## Console
```
LOG "in try" "a"
LOG "run" "la"
```

# Update
```js
document.querySelector("#toggle").click();
```
## Console
```
LOG "run" "Ua"
```

# Update `{"title":"b"}`
## Console
```
LOG "in try" "b"
LOG "run" "Ub"
```

# Update
```js
document.querySelector("#pend").click();
```

# Update `{"title":"c"}`
## Console
```
LOG "run" "Uc"
```

# Update `{"title":"d"}`
## Console
```
LOG "run" "Ud"
```

# Update
```js
document.querySelector("#settle").click();
```
```html
<b>
  done
</b>
<button
  id="toggle"
>
  toggle
</button>
<button
  id="pend"
>
  pend
</button>
<button
  id="settle"
>
  settle
</button>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "done"
```
## Console
```
LOG "in try" "d"
```

# Update `{"title":"e"}`
## Console
```
LOG "in try" "e"
LOG "run" "Ue"
```

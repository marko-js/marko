# Render `{"bs":[1],"note":"a"}`
```html
<button
  class="reset"
>
  reset
</button>
<div>
  1:a
</div>
```

# Update
```js
for (const b of document.querySelectorAll(".reset")) {
  b.click();
}
```

# Update `{"bs":[1,2],"note":"b"}`
```html
<button
  class="reset"
>
  reset
</button>
<div>
  1:b
</div>
<button
  class="reset"
>
  reset
</button>
<div>
  2:b
</div>
```
## Change
```
UPDATE: div:nth-of-type(1)::text@2 "a" => "b"
INSERT: button:nth-of-type(2), div:nth-of-type(2)
INSERT: div:nth-of-type(2)::text("2"), div:nth-of-type(2)::text(":"), div:nth-of-type(2)::text("b")
UPDATE: div:nth-of-type(2)::text@0 "" => "2"
UPDATE: div:nth-of-type(2)::text@2 "" => "b"
```

# Update `{"bs":[1,2],"note":"c"}`
```html
<button
  class="reset"
>
  reset
</button>
<div>
  1:c
</div>
<button
  class="reset"
>
  reset
</button>
<div>
  2:c
</div>
```
## Change
```
UPDATE: div:nth-of-type(1)::text@2 "b" => "c"
UPDATE: div:nth-of-type(2)::text@2 "b" => "c"
```

# Update
```js
for (const b of document.querySelectorAll(".reset")) {
  b.click();
}
```

# Update `{"bs":[2],"note":"d"}`
```html
<button
  class="reset"
>
  reset
</button>
<div>
  2:d
</div>
```
## Change
```
REMOVE: .reset
REMOVE: div
UPDATE: div::text@0 "1" => "2"
UPDATE: div::text@2 "c" => "d"
```

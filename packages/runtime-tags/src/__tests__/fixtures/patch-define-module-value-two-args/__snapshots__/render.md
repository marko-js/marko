# Render `{"label":"a"}`
```html
<em>
  akm a!km
</em>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"label":"b"}`
```html
<em>
  bkm b!km
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em::text@0 "akm" => "bkm"
UPDATE: em::text@4 "a!km" => "b!km"
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: em
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<em>
  bkm b!km
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: em
UPDATE: em::text@0 "" => "bkm"
UPDATE: em::text@4 "" => "b!km"
```

# Update `{"label":"c"}`
```html
<em>
  ckm c!km
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em::text@0 "bkm" => "ckm"
UPDATE: em::text@4 "b!km" => "c!km"
```

# Render `{"on":false,"note":"a","title":"1"}`
```html
<p>
  none
</p>
```

# Update `{"on":true,"note":"b","title":"2"}`
```html
<section>
  <i>
    2
  </i>
</section>
<button>
  open
</button>
```
## Change
```
REMOVE: p
INSERT: section, button
INSERT: section > i
UPDATE: section > i::text " " => "2"
```

# Update `{"on":true,"note":"c","title":"3"}`
```html
<section>
  <i>
    3
  </i>
</section>
<button>
  open
</button>
```
## Change
```
UPDATE: section > i::text "2" => "3"
```

# Update
```js
document.querySelector("button").click();
```
```html
<section>
  <i>
    3
  </i>
</section>
<button>
  open
</button>
<b>
  c
</b>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "c"
```

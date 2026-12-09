# Render `{"rows":[{"id":"x","big":true,"items":[{"id":"a","label":"A1"}]}]}`
```html
<div
  class="big"
>
  <span>
    A1
  </span>
</div>
<button>
  none
</button>
```

# Update `{"rows":[{"id":"w","big":false,"items":[{"id":"c","label":"C2"}]},{"id":"x","big":true,"items":[{"id":"a","label":"A2"}]}]}`
```html
<div
  class="small"
>
  <span>
    C2
  </span>
</div>
<div
  class="big"
>
  <span>
    A2
  </span>
</div>
<button>
  none
</button>
```
## Change
```
INSERT: .small
INSERT: .small > span
UPDATE: .small > span::text " " => "C2"
UPDATE: .big > span::text "A1" => "A2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div
  class="small"
>
  <span>
    C2
  </span>
</div>
<div
  class="big"
>
  <span>
    A2
  </span>
</div>
<button>
  w:C2,x:A2
</button>
```
## Change
```
UPDATE: button::text "none" => "w:C2,x:A2"
```

# Update assertRead

# Render `{"rows":[{"id":"x","items":[{"id":"a","label":"A1"}]}]}`
```html
<i>
  1
</i>
<div>
  <span>
    A1
  </span>
</div>
<button>
  none
</button>
```

# Update changeUnwatchedBranch

# Update `{"rows":[{"id":"w","items":[{"id":"c","label":"C2"}]},{"id":"x","items":[{"id":"a","label":"A2"}]}]}`
## Console
```
ERROR Error: A patch changes a branch the page holds no marker for: the `<if>`'s condition differs from the page's render, but a patch takes it as unchanged, since it comes from outside `input` and `$global` (a server global, a module variable or a call, read here or passed in by a caller). Pass a value that differs between renders through `input` or `$global`.
```

## Patch rejected (navigate)

# Update restoreUnwatchedBranch

# Update `{"rows":[{"id":"w","items":[{"id":"c","label":"C3"}]},{"id":"x","items":[{"id":"a","label":"A3"}]}]}`
```html
<i>
  2
</i>
<div>
  <span>
    C3
  </span>
</div>
<div>
  <span>
    A3
  </span>
</div>
<button>
  none
</button>
```
## Change
```
UPDATE: i::text "1" => "2"
INSERT: div:nth-of-type(1)
INSERT: div:nth-of-type(1) > span
UPDATE: div:nth-of-type(1) > span::text " " => "C3"
UPDATE: div:nth-of-type(2) > span::text "A1" => "A3"
```

# Update
```js
document.querySelector("button").click();
```
```html
<i>
  2
</i>
<div>
  <span>
    C3
  </span>
</div>
<div>
  <span>
    A3
  </span>
</div>
<button>
  w:C3,x:A3
</button>
```
## Change
```
UPDATE: button::text "none" => "w:C3,x:A3"
```

# Update assertRead

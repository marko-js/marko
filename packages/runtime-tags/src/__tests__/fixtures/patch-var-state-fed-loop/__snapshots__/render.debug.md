# Render `{"suffix":"a"}`
```html
<span>
  xa
</span>
<p>
  [xa]
</p>
<button>
  +
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  ya
</span>
<p>
  [ya]
</p>
<button>
  +
</button>
```
## Change
```
UPDATE: span::text "xa" => "ya"
UPDATE: p::text "[xa]" => "[ya]"
```

# Update assertVarFollowsState

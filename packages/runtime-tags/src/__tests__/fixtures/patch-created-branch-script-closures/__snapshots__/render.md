# Render `{"projection":null,"baseXp":1,"playerId":"p"}`
```html
<button>
  0
</button>
<p>
  route
</p>
```

# Update `{"projection":{"skill":"wood"},"baseXp":2,"playerId":"p"}`
```html
<button>
  0
</button>
<p>
  route
</p>
```
## Change
```
UPDATE: body[data-watch] null => "wood:2:p:0"
```

# Update assertWatchBeforeClick

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  1
</button>
<p>
  route
</p>
```
## Change
```
UPDATE: body[data-watch] "wood:2:p:0" => "wood:2:p:1"
UPDATE: button::text "0" => "1"
```

# Update assertWatchAfterClick

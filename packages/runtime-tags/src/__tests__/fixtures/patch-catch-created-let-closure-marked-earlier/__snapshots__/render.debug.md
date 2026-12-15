# Render `{"failA":true,"failB":false,"label":"a"}`
```html
<i>
  a
</i>
<p>
  ok
</p>
```

# Update `{"failA":true,"failB":false,"label":"L"}`
```html
<i>
  L
</i>
<p>
  ok
</p>
```
## Change
```
REMOVE: i
INSERT: i
```

# Update `{"failA":true,"failB":true,"label":"M"}`
```html
<i>
  M
</i>
<button>
  M
</button>
<em>
  M
</em>
```
## Change
```
REMOVE: i
REMOVE: p
INSERT: i
INSERT: button, em
```
## Console
```
LOG "effect" "M"
```

# Update assertEffectRuns

# Update
```js
document.querySelector("button").click();
```
```html
<i>
  M
</i>
<button>
  M!
</button>
<em>
  M
</em>
```
## Change
```
UPDATE: button::text "M" => "M!"
```
## Console
```
LOG "effect" "M!"
```

# Update assertEffectRuns

# Update `{"failA":true,"failB":true,"label":"N"}`
```html
<i>
  N
</i>
<button>
  N
</button>
<em>
  N
</em>
```
## Change
```
REMOVE: button
REMOVE: em
REMOVE: i
INSERT: i
INSERT: button, em
```
## Console
```
LOG "effect" "N"
```

# Update assertEffectRuns

# Update
```js
document.querySelector("button").click();
```
```html
<i>
  N
</i>
<button>
  N!
</button>
<em>
  N
</em>
```
## Change
```
UPDATE: button::text "N" => "N!"
```
## Console
```
LOG "effect" "N!"
```

# Update assertEffectRuns

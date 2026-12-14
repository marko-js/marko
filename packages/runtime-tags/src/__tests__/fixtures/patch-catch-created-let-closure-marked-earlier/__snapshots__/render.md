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
UPDATE: i::text "a" => "L"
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
REMOVE: p
UPDATE: i::text "L" => "M"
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
  M!
</button>
<em>
  N
</em>
```
## Change
```
UPDATE: i::text "M" => "N"
UPDATE: em::text "M" => "N"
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
  M!!
</button>
<em>
  N
</em>
```
## Change
```
UPDATE: button::text "M!" => "M!!"
```
## Console
```
LOG "effect" "M!!"
```

# Update assertEffectRuns

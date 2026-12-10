# Render `{"label":"a"}`
```html
<button>
  +
</button>
<div>
  <b>
    0
  </b>
  <i>
    a
  </i>
</div>
```

# Update
```js
document.querySelector("button").click();
```

# Update refuseFlushScript

# Update `{"label":"b"}`

# Update
```html
<button>
  +
</button>
<div>
  <b>
    1
  </b>
  <i>
    a
  </i>
</div>
```
## Change
```
UPDATE: div > b::text "0" => "1"
```
## Console
```
WARN "A patch flush's script did not run. If this page's Content Security Policy blocked it, its script-src must allow the document's nonce, $global.cspNonce (\"\")."
ERROR TypeError: script.f is not a function
```

## Patch rejected (navigate)

# Update rendersTheLet

# Update allowFlushScripts

# Update `{"label":"c"}`
```html
<button>
  +
</button>
<div>
  <b>
    1
  </b>
  <i>
    c
  </i>
</div>
```
## Change
```
UPDATE: div > i::text "a" => "c"
```

# Update appliesTheNextPatch

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  +
</button>
<div>
  <b>
    2
  </b>
  <i>
    c
  </i>
</div>
```
## Change
```
UPDATE: div > b::text "1" => "2"
```

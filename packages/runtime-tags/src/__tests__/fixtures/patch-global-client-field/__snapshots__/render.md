# Render `{"show":true,"$global":{"user":"bob","serializedGlobals":["user"]}}`
```html
<button>
  toggle
</button>
<p>
  bob
</p>
<button>
  log
</button>
<p>
  bob
</p>
<button>
  log
</button>
```

# Update `{"show":false,"$global":{"user":"ann","serializedGlobals":["user"]}}`
```html
<button>
  toggle
</button>
<p>
  ann
</p>
<button>
  log
</button>
<p>
  hidden
</p>
<button>
  log
</button>
```
## Change
```
UPDATE: p:nth-of-type(1)::text "bob" => "ann"
UPDATE: p:nth-of-type(2)::text "bob" => "hidden"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<p>
  hidden
</p>
<button>
  log
</button>
<p>
  hidden
</p>
<button>
  log
</button>
```
## Change
```
UPDATE: p:nth-of-type(1)::text "ann" => "hidden"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<p>
  ann
</p>
<button>
  log
</button>
<p>
  hidden
</p>
<button>
  log
</button>
```
## Change
```
UPDATE: p:nth-of-type(1)::text "hidden" => "ann"
```

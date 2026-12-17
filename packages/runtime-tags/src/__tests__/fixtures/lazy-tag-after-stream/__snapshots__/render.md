# Render
```html
loadingloading
```

# Update
```html
<span>
  loaded
</span>
<input
  value="ok"
/>
<button>
  ok 0
</button>
<em>
  load failed
</em>
<input
  value="ok"
/>
<button>
  caught 0
</button>
```
## Change
```
REMOVE: ::text("loading")
REMOVE: ::text("loading")
INSERT: span, input:nth-of-type(1), button:nth-of-type(1)
INSERT: button:nth-of-type(1)::text("ok ")
INSERT: button:nth-of-type(1)::text("0")
INSERT: em
INSERT: input:nth-of-type(2), button:nth-of-type(2)
INSERT: button:nth-of-type(2)::text("caught ")
INSERT: button:nth-of-type(2)::text("0")
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<span>
  loaded
</span>
<input
  value="ok"
/>
<button>
  ok 1
</button>
<em>
  load failed
</em>
<input
  value="ok"
/>
<button>
  caught 1
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text@3 "0" => "1"
UPDATE: button:nth-of-type(2)::text@7 "0" => "1"
```

# Update assertButtonsResumed

# Update assertInvalidInputReverted

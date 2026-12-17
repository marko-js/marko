# Render
```html
<button>
  0
</button>
<noscript
  id="afph0"
/>
<noscript
  id="afph1"
/>
```

# Update
```html
<button>
  0
</button>
<button>
  0
</button>
<noscript
  id="afph1"
/>
<div
  id="af0"
  style="display:none"
/>
```
## Change
```
REMOVE: #afph0
INSERT: button:nth-of-type(2)
INSERT: button:nth-of-type(2)
INSERT: button:nth-of-type(2)::text("0")
INSERT: #af0
REMOVE: #af0 > button
```

# Update
```html
<button>
  0
</button>
<button>
  0
</button>
<button>
  0
</button>
<div
  id="af0"
  style="display:none"
/>
<div
  id="af1"
  style="display:none"
/>
```
## Change
```
REMOVE: #afph1
INSERT: button:nth-of-type(3)
INSERT: button:nth-of-type(3)
INSERT: button:nth-of-type(3)::text("0")
INSERT: #af1
REMOVE: #af1 > button
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  1
</button>
<button>
  1
</button>
<button>
  1
</button>
<div
  id="af0"
  style="display:none"
/>
<div
  id="af1"
  style="display:none"
/>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "0" => "1"
UPDATE: button:nth-of-type(2)::text "0" => "1"
UPDATE: button:nth-of-type(3)::text "0" => "1"
```

# Update assertCountersUpdated

# Render
```html
<noscript
  id="afph0"
/>
```

# Update
```html
<button>
  0
</button>
tail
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
INSERT: #afph1
REMOVE: #afph0
REMOVE: #afph1
INSERT: button
INSERT: button
INSERT: button::text("0")
INSERT: ::text("tail")
INSERT: #af0
INSERT: #af0 > #afph1
REMOVE: #af0 > #afph1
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
tail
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
UPDATE: button::text "0" => "1"
```

# Update assertCountersUpdated

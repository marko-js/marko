# Render
```html
<button>
  0
</button>
done
<div
  id="af0"
  style="display:none"
/>
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  1
</button>
done
<div
  id="af0"
  style="display:none"
/>
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update assertCountersUpdated

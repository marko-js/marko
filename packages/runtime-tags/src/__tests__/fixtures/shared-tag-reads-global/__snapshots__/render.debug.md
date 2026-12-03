# Render `{"$global":{"locale":"de","serializedGlobals":["locale"]}}`
```html
<button>
  de
</button>
<button>
  de
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  fr
</button>
<button>
  fr
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "de" => "fr"
UPDATE: button:nth-of-type(2)::text "de" => "fr"
```

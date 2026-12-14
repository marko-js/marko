# Render `{"show":false,"$global":{"user":"Ann","serializedGlobals":["user"]}}`

# Update `{"show":true,"$global":{"user":"Ann","serializedGlobals":["user"]}}`
```html
<button>
  toggle
</button>
<button
  class="detail"
>
  check
</button>
```
## Change
```
INSERT: button:nth-of-type(1), .detail
```

# Update
```js
document.querySelector(".detail").click();
```
```html
<button>
  toggle
</button>
<button
  class="detail"
>
  hidden
</button>
```
## Change
```
REMOVE: .detail::text("check")
INSERT: .detail::text("hidden")
```

# Update
```js
document.querySelector("button").click();
```

# Update
```js
document.querySelector(".detail").click();
```
```html
<button>
  toggle
</button>
<button
  class="detail"
>
  Ann
</button>
```
## Change
```
REMOVE: .detail::text("hidden")
INSERT: .detail::text("Ann")
```

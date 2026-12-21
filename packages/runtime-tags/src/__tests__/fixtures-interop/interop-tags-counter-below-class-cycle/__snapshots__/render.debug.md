# Render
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
```

# Update
```js
document.querySelectorAll("button")[2].click();
```
```html
<button>
  0
</button>
<button>
  0
</button>
<button>
  1
</button>
```
## Change
```
UPDATE: button:nth-of-type(3)::text "0" => "1"
```

# Render `{"user":{"id":1,"address":{"city":"Rome","street":"Via Appia"}}}`
```html
<button>
  toggle
</button>
<p>
  Via Appia
</p>
<p>
  Via Appia
</p>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: p
REMOVE: p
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
  Via Appia
</p>
<p>
  Via Appia
</p>
```
## Change
```
INSERT: p:nth-of-type(1), p:nth-of-type(2)
UPDATE: p:nth-of-type(1)::text " " => "Via Appia"
UPDATE: p:nth-of-type(2)::text " " => "Via Appia"
```

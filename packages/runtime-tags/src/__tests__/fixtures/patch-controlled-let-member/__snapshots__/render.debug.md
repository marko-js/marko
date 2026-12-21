# Render `{"user":{"name":"Ann","email":"SECRET_email","address":{"city":"Annville","street":"SECRET_street"}}}`
```html
<h1>
  Ann
</h1>
<p>
  Annville
</p>
<button>
  Sign out
</button>
```

# Update `{"user":{"name":"Ben","email":"SECRET_email","address":{"city":"Benville","street":"SECRET_street"}}}`
```html
<h1>
  Ben
</h1>
<p>
  Benville
</p>
<button>
  Sign out
</button>
```
## Change
```
UPDATE: h1::text "Ann" => "Ben"
UPDATE: p::text "Annville" => "Benville"
```

# Update
```js
document.querySelector("button").click();
```
## Console
```
LOG { name: 'Guest', address: { city: '' } }
```

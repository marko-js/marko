# Render `{"promise":{}}`
```html
<p>
  a:Ada:1
</p>
<pre>
  a,Ada
</pre>
```

# Update
```js
assert.equal(document.querySelector("pre").textContent, "a,Ada");
```

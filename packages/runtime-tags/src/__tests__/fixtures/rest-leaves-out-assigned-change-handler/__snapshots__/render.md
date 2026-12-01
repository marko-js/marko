# Render
```html
<p>
  undefined undefined
</p>
<p>
  label a
</p>
<p>
  a value,valueChange
</p>
<p>
  a 
</p>
<button>
  Update
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<p>
  undefined undefined
</p>
<p>
  label a!
</p>
<p>
  a! value,valueChange
</p>
<p>
  a! 
</p>
<button>
  Update
</button>
```
## Change
```
UPDATE: p:nth-of-type(2)::text@6 "a" => "a!"
UPDATE: p:nth-of-type(3)::text@0 "a" => "a!"
UPDATE: p:nth-of-type(4)::text@0 "a" => "a!"
```

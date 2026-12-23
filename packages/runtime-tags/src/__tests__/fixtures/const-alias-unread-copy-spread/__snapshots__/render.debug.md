# Render `{"name":"Ann","age":30,"pet":{"name":"Rex","age":0,"color":"brown"},"friends":[{"name":"Bob","age":40},{"name":"Cat","age":50}]}`
```html
<p>
  Ann is 30
</p>
<button>
  birthday
</button>
<p>
  Rex is 0
</p>
<p>
  Rex is 0
</p>
<p>
  Bob is 40
</p>
<p>
  Cat is 50
</p>
```

# Update
```js
document.querySelector("button").click();
```
```html
<p>
  Ann is 30
</p>
<button>
  birthday
</button>
<p>
  Rex is 1
</p>
<p>
  Rex is 1
</p>
<p>
  Rex is 1
</p>
<p>
  Bob is 40
</p>
<p>
  Cat is 50
</p>
```
## Change
```
UPDATE: p:nth-of-type(2)::text@7 "0" => "1"
INSERT: p:nth-of-type(3)
UPDATE: p:nth-of-type(3)::text@0 "" => "Rex"
UPDATE: p:nth-of-type(3)::text@7 "" => "1"
UPDATE: p:nth-of-type(4)::text@7 "0" => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<p>
  Ann is 30
</p>
<button>
  birthday
</button>
<p>
  Rex is 2
</p>
<p>
  Rex is 2
</p>
<p>
  Rex is 2
</p>
<p>
  Bob is 40
</p>
<p>
  Cat is 50
</p>
```
## Change
```
UPDATE: p:nth-of-type(2)::text@7 "1" => "2"
UPDATE: p:nth-of-type(3)::text@7 "1" => "2"
UPDATE: p:nth-of-type(4)::text@7 "1" => "2"
```

# Render `{"items":[{"id":1,"text":"a"},{"id":2,"text":"b"}],"label":"x"}`
```html
<p>
  a
</p>
<p>
  b
</p>
<output>
  x 
</output>
```

# Update `{"items":[{"id":2,"text":"b2"},{"id":3,"text":"c"}],"label":"y"}`
```html
<p>
  b2
</p>
<p>
  c
</p>
<output>
  y 
</output>
```
## Change
```
REMOVE: p
UPDATE: p:nth-of-type(1)::text "b" => "b2"
INSERT: p:nth-of-type(2)
UPDATE: output::text@0 "x" => "y"
```

# Update
```js
document.querySelector("p").click();
```
```html
<p>
  b2
</p>
<p>
  c
</p>
<output>
  y 2y
</output>
```
## Change
```
UPDATE: output::text@2 "" => "2y"
```

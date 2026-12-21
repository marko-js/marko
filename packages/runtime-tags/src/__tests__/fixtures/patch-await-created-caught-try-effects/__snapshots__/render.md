# Render `{"show":false}`
```html
<output />
```

# Update `{"show":true,"promise":{"value":"a"}}`
```html
<output>
  catch script 
</output>
<p>
  a
</p>
<i>
  caught
</i>
```
## Change
```
INSERT: output::text("catch script ")
INSERT: p, i
```

# Render `{"title":"a","label":"k"}`
```html
<output
  id="out"
/>
<pre>
  k
</pre>
```

# Update `{"title":"b","label":"l"}`
```html
<output
  id="out"
/>
<pre>
  l
</pre>
```
## Change
```
UPDATE: pre::text "k" => "l"
```

# Update assertShown

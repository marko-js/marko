# Render `{"x":1,"promise":{}}`
```html
<pre
  id="log"
>
  early:new;late:same;
</pre>
```

# Update `{"x":2,"promise":{"value":"q"}}`
```html
<pre
  id="log"
>
  early:new;late:same;early:new;late:same;
</pre>
```
## Change
```
INSERT: ::text("loading")
REMOVE: ::text("loading")
INSERT: #log::text("early:new;late:same;early:new;")
REMOVE: #log::text("early:new;late:same;")
REMOVE: #log::text("early:new;late:same;early:new;")
INSERT: #log::text("early:new;late:same;early:new;late:same;")
```

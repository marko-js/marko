# Render `{"show":false,"promise":{},"title":"a"}`
```html
<button>
  0
</button>
```

# Update `{"show":true,"promise":{},"title":"b"}`
```html
<button>
  0
</button>
done
```
## Change
```
INSERT: ::text("done")
```

# Update `{"show":true,"promise":{},"title":"c"}`
```html
<button>
  0
</button>
<em>
  boom c
</em>
```
## Change
```
REMOVE: ::text("done")
INSERT: em
```

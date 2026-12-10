# Render `{"title":"a","show":false}`
```html
<p>
  x:0
</p>
<p>
  y:0
</p>
```

# Update `{"title":"b","show":true}`
```html
<p>
  x:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<p>
  y:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
```
## Change
```
INSERT: span:nth-of-type(1), button:nth-of-type(1)
INSERT: span:nth-of-type(2), button:nth-of-type(2)
```

# Update
```js
document.querySelector("button").click();
```
```html
<p>
  x:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<p>
  y:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@2 "0" => "1"
```

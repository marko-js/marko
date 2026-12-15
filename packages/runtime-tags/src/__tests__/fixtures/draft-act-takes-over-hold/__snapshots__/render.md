# Render
```html
<p>
  source
</p>
<button>
  wait
</button>
<button>
  stay
</button>
```

# Update
```js
click(document, "button:first-of-type");
```
```html
<p>
  waiting
</p>
<button>
  wait
</button>
<button>
  stay
</button>
```
## Change
```
UPDATE: p::text "source" => "waiting"
```

# Update
```js
click(document, "button:last-of-type");
```
```html
<p>
  source
</p>
<button>
  wait
</button>
<button>
  stay
</button>
```
## Change
```
UPDATE: p::text "staying" => "source"
UPDATE: p::text "waiting" => "source"
```

# Update
```js
(document.defaultView).settle();
await new Promise(setImmediate);
```

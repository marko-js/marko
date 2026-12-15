# Render
```html
<p>
  idle
</p>
<button>
  load
</button>
<button>
  cached
</button>
<span>
  none
</span>
```

# Update
```js
click(document, "load");
await frames(document);
click(document, "cached");
await frames(document);
(document.defaultView).settleLoad("late");
await frames(document);
assert.equal(document.querySelector("p").textContent, "idle");
```
```html
<p>
  idle
</p>
<button>
  load
</button>
<button>
  cached
</button>
<span>
  cached
</span>
```
## Change
```
UPDATE: p::text "idle" => "idle"
UPDATE: p::text "pending" => "idle"
UPDATE: span::text "none" => "cached"
```

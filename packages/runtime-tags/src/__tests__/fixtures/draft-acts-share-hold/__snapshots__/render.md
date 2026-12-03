# Render
```html
<p>
  source
</p>
<a
  href="/next"
>
  navigate
</a>
<button>
  stay
</button>
```

# Update
```js
click(document, "a");
```
```html
<p>
  navigating
</p>
<a
  href="/next"
>
  navigate
</a>
<button>
  stay
</button>
```
## Change
```
UPDATE: p::text "source" => "navigating"
```

# Update
```js
click(document, "button");
```
```html
<p>
  staying
</p>
<a
  href="/next"
>
  navigate
</a>
<button>
  stay
</button>
```
## Change
```
UPDATE: p::text "navigating" => "staying"
```

# Update
```js
const window = document.defaultView;
window.dispatchEvent(
  new window.PageTransitionEvent("pageshow", { persisted: true }),
);
```
```html
<p>
  source
</p>
<a
  href="/next"
>
  navigate
</a>
<button>
  stay
</button>
```
## Change
```
UPDATE: p::text "staying" => "source"
```

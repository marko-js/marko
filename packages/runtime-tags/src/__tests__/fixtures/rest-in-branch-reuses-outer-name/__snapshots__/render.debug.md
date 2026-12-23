# Render `{"home":{"href":"/"},"pages":[{"label":"About","href":"/about"}]}`
```html
<button>
  Toggle
</button>
<a
  href="/about"
>
  About
</a>
<a
  href="/"
>
  Home
</a>
```

# Update
```js
assert.deepEqual(
  Array.from(document.querySelectorAll("a"), getHref),
  expected,
);
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  Toggle
</button>
<a
  href="/"
>
  Home
</a>
```
## Change
```
REMOVE: a
```

# Update
```js
assert.deepEqual(
  Array.from(document.querySelectorAll("a"), getHref),
  expected,
);
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  Toggle
</button>
<a
  href="/about"
>
  About
</a>
<a
  href="/"
>
  Home
</a>
```
## Change
```
INSERT: a:nth-of-type(1)
UPDATE: a:nth-of-type(1)[href] null => "/about"
UPDATE: a:nth-of-type(1)::text " " => "About"
```

# Update
```js
assert.deepEqual(
  Array.from(document.querySelectorAll("a"), getHref),
  expected,
);
```

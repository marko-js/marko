# Render
```html
<p>
  idle
</p>
<button>
  button
</button>
<a
  href="/next"
>
  modified
</a>
<a
  href="/next"
>
  keydown
</a>
<a
  href="/next"
  target="_blank"
>
  blank
</a>
<a
  download=""
  href="/next"
>
  download
</a>
<a
  href="mailto:a@example.com"
>
  mailto
</a>
<a
  href="#top"
>
  fragment
</a>
<a
  href="/next"
>
  prevented
</a>
<form
  method="dialog"
>
  <button>
    dialog
  </button>
</form>
<a
  href="https://example.com/next"
>
  navigates
</a>
```

# Update
```js
click(document, "button");
```

# Update
```js
click(document, "modified", { ctrlKey: true });
```
```html
<p>
  idle
</p>
<button>
  button
</button>
<a
  href="/next"
>
  modified
</a>
<a
  href="/next"
>
  keydown
</a>
<a
  href="/next"
  target="_blank"
>
  blank
</a>
<a
  download=""
  href="/next"
>
  download
</a>
<a
  href="mailto:a@example.com"
>
  mailto
</a>
<a
  href="#top"
>
  fragment
</a>
<a
  href="/next"
>
  prevented
</a>
<form
  method="dialog"
>
  <button>
    dialog
  </button>
</form>
<a
  href="https://example.com/next"
>
  navigates
</a>
```
## Change
```
UPDATE: p::text "idle" => "idle"
UPDATE: p::text "pending" => "idle"
```

# Update
```js
click(document, "keydown", {}, "keydown");
```

# Update
```js
click(document, "blank");
```
```html
<p>
  idle
</p>
<button>
  button
</button>
<a
  href="/next"
>
  modified
</a>
<a
  href="/next"
>
  keydown
</a>
<a
  href="/next"
  target="_blank"
>
  blank
</a>
<a
  download=""
  href="/next"
>
  download
</a>
<a
  href="mailto:a@example.com"
>
  mailto
</a>
<a
  href="#top"
>
  fragment
</a>
<a
  href="/next"
>
  prevented
</a>
<form
  method="dialog"
>
  <button>
    dialog
  </button>
</form>
<a
  href="https://example.com/next"
>
  navigates
</a>
```
## Change
```
UPDATE: p::text "idle" => "idle"
UPDATE: p::text "pending" => "idle"
```

# Update
```js
click(document, "download");
```

# Update
```js
click(document, "mailto");
```
```html
<p>
  idle
</p>
<button>
  button
</button>
<a
  href="/next"
>
  modified
</a>
<a
  href="/next"
>
  keydown
</a>
<a
  href="/next"
  target="_blank"
>
  blank
</a>
<a
  download=""
  href="/next"
>
  download
</a>
<a
  href="mailto:a@example.com"
>
  mailto
</a>
<a
  href="#top"
>
  fragment
</a>
<a
  href="/next"
>
  prevented
</a>
<form
  method="dialog"
>
  <button>
    dialog
  </button>
</form>
<a
  href="https://example.com/next"
>
  navigates
</a>
```
## Change
```
UPDATE: p::text "idle" => "idle"
UPDATE: p::text "pending" => "idle"
```

# Update
```js
click(document, "fragment");
```

# Update
```js
click(document, "prevented");
```
```html
<p>
  idle
</p>
<button>
  button
</button>
<a
  href="/next"
>
  modified
</a>
<a
  href="/next"
>
  keydown
</a>
<a
  href="/next"
  target="_blank"
>
  blank
</a>
<a
  download=""
  href="/next"
>
  download
</a>
<a
  href="mailto:a@example.com"
>
  mailto
</a>
<a
  href="#top"
>
  fragment
</a>
<a
  href="/next"
>
  prevented
</a>
<form
  method="dialog"
>
  <button>
    dialog
  </button>
</form>
<a
  href="https://example.com/next"
>
  navigates
</a>
```
## Change
```
UPDATE: p::text "idle" => "idle"
UPDATE: p::text "pending" => "idle"
```

# Update
```js
click(document, "dialog");
```

# Update
```js
click(document, "navigates");
```
```html
<p>
  pending
</p>
<button>
  button
</button>
<a
  href="/next"
>
  modified
</a>
<a
  href="/next"
>
  keydown
</a>
<a
  href="/next"
  target="_blank"
>
  blank
</a>
<a
  download=""
  href="/next"
>
  download
</a>
<a
  href="mailto:a@example.com"
>
  mailto
</a>
<a
  href="#top"
>
  fragment
</a>
<a
  href="/next"
>
  prevented
</a>
<form
  method="dialog"
>
  <button>
    dialog
  </button>
</form>
<a
  href="https://example.com/next"
>
  navigates
</a>
```
## Change
```
UPDATE: p::text "idle" => "pending"
```

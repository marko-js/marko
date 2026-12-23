# Render `{"users":[{"id":"a","name":"Ann","title":"Author"},{"id":"b","name":"Bob","title":"Baker"}]}`
```html
<button>
  toggle
</button>
<input
  value="Ann"
/>
<b
  id="a"
  title="Author"
>
  Ann
</b>
<button>
  toggle
</button>
<input
  value="Bob"
/>
<b
  id="b"
  title="Baker"
>
  Bob
</b>
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  toggle
</button>
<p
  id="a"
  title="Author"
>
  Ann
</p>
<button>
  toggle
</button>
<p
  id="b"
  title="Baker"
>
  Bob
</p>
```
## Change
```
REMOVE: #a
REMOVE: #b
REMOVE: input
REMOVE: input
INSERT: #a
UPDATE: #a[id] null => "a"
UPDATE: #a[title] null => "Author"
UPDATE: #a::text " " => "Ann"
INSERT: #b
UPDATE: #b[id] null => "b"
UPDATE: #b[title] null => "Baker"
UPDATE: #b::text " " => "Bob"
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  toggle
</button>
<input
  value="Ann"
/>
<b
  id="a"
  title="Author"
>
  Ann
</b>
<button>
  toggle
</button>
<input
  value="Bob"
/>
<b
  id="b"
  title="Baker"
>
  Bob
</b>
```
## Change
```
REMOVE: #a
REMOVE: #b
INSERT: input:nth-of-type(1)
UPDATE: input:nth-of-type(1)[value] null => "Ann"
INSERT: #a
UPDATE: #a[id] null => "a"
UPDATE: #a[title] null => "Author"
UPDATE: #a::text " " => "Ann"
INSERT: input:nth-of-type(2)
UPDATE: input:nth-of-type(2)[value] null => "Bob"
INSERT: #b
UPDATE: #b[id] null => "b"
UPDATE: #b[title] null => "Baker"
UPDATE: #b::text " " => "Bob"
```

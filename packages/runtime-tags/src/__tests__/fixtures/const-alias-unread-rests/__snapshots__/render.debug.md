# Render `{"users":[{"id":"a","name":"Ann","title":"Author"},{"id":"b","name":"Bob","title":"Baker"}],"place":{"id":"c","address":{"city":"Rome","lang":"it"}},"pet":{"id":"d","title":"Dog"},"codes":[["a","b","c","d","e"]],"names":["Ann","Bob","Cat","Dan"]}`
```html
<button>
  reverse
</button>
<p
  title="Author"
>
  Ann
</p>
<p
  name="Ann"
>
  Author
</p>
<p
  title="Author"
>
  Ann
</p>
<p
  title="Author"
>
  Ann 2
</p>
<p
  id="a"
  title="Author"
>
  Ann
</p>
<p
  title="Author"
>
  a Ann
</p>
<p
  title="Baker"
>
  Bob
</p>
<p
  name="Bob"
>
  Baker
</p>
<p
  title="Baker"
>
  Bob
</p>
<p
  title="Baker"
>
  Bob 2
</p>
<p
  id="b"
  title="Baker"
>
  Bob
</p>
<p
  title="Baker"
>
  b Bob
</p>
<p
  lang="it"
>
  Rome
</p>
<p>
  a c d,e
</p>
<p
  title="Dog"
/>
<p>
  Bob Cat,Dan
</p>
<p
  title="Baker"
>
  Bob
</p>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  reverse
</button>
<p
  title="Baker"
>
  Bob
</p>
<p
  name="Bob"
>
  Baker
</p>
<p
  title="Baker"
>
  Bob
</p>
<p
  title="Baker"
>
  Bob 2
</p>
<p
  id="b"
  title="Baker"
>
  Bob
</p>
<p
  title="Baker"
>
  b Bob
</p>
<p
  title="Author"
>
  Ann
</p>
<p
  name="Ann"
>
  Author
</p>
<p
  title="Author"
>
  Ann
</p>
<p
  title="Author"
>
  Ann 2
</p>
<p
  id="a"
  title="Author"
>
  Ann
</p>
<p
  title="Author"
>
  a Ann
</p>
<p
  lang="it"
>
  Rome
</p>
<p>
  a c d,e
</p>
<p
  title="Dog"
/>
<p>
  Bob Cat,Dan
</p>
<p
  title="Baker"
>
  Bob
</p>
```
## Change
```
REMOVE: #b
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
INSERT: p:nth-of-type(1), p:nth-of-type(2), p:nth-of-type(3), p:nth-of-type(4), #b, p:nth-of-type(6)
```

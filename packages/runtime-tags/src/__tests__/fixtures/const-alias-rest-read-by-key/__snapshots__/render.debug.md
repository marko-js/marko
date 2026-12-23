# Render `{"user":{"id":"a","title":"Author"},"people":[{"id":"a","title":"Author","address":{"city":"Paris","lang":"fr"}},{"id":"b","title":"Chef","address":{"city":"Rome","lang":"it"}}],"pet":{"id":"c","title":"Cat","lang":"en"}}`
```html
<button>
  promote
</button>
<p
  title="Author"
/>
<p>
  Author
</p>
<p>
  Chef
</p>
<p
  lang="it"
>
  Rome
</p>
<p
  id="c"
  lang="en"
>
  Cat
</p>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  promote
</button>
<p
  title="Baker"
/>
<p>
  Baker
</p>
<p>
  Chef
</p>
<p
  lang="it"
>
  Rome
</p>
<p
  id="c"
  lang="en"
>
  Cat
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)[title] "Author" => "Baker"
UPDATE: p:nth-of-type(2)::text "Author" => "Baker"
```

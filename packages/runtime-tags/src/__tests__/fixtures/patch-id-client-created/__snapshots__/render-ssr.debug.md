# Render `{"items":[{"key":"a"},{"key":"b"}],"prefix":"old"}`
```html
<button>
  add
</button>
<h2
  id="sM_-_a_-headingId"
>
  a
</h2>
<input
  aria-describedby="sM_-_a_-headingId"
  title="old sM_-_a_-headingId"
/>
<h2
  id="sM_-_b_-headingId"
>
  b
</h2>
<input
  aria-describedby="sM_-_b_-headingId"
  title="old sM_-_b_-headingId"
/>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  add
</button>
<h2
  id="sM_-_a_-headingId"
>
  a
</h2>
<input
  aria-describedby="sM_-_a_-headingId"
  title="old sM_-_a_-headingId"
/>
<h2
  id="sM_-_b_-headingId"
>
  b
</h2>
<input
  aria-describedby="sM_-_b_-headingId"
  title="old sM_-_b_-headingId"
/>
<h2
  id="cM_0"
>
  c
</h2>
<input
  aria-describedby="cM_0"
  title="old cM_0"
/>
```
## Change
```
INSERT: #cM_0, input:nth-of-type(3)
UPDATE: input:nth-of-type(3)[title] null => "old cM_0"
```

# Update `{"items":[{"key":"a"},{"key":"b"}],"prefix":"next"}`
```html
<button>
  add
</button>
<h2
  id="sM_-_a_-headingId"
>
  a
</h2>
<input
  aria-describedby="sM_-_a_-headingId"
  title="next sM_-_a_-headingId"
/>
<h2
  id="sM_-_b_-headingId"
>
  b
</h2>
<input
  aria-describedby="sM_-_b_-headingId"
  title="next sM_-_b_-headingId"
/>
<h2
  id="cM_0"
>
  c
</h2>
<input
  aria-describedby="cM_0"
  title="next cM_0"
/>
```
## Change
```
UPDATE: input:nth-of-type(1)[title] "old sM_-_a_-headingId" => "next sM_-_a_-headingId"
UPDATE: input:nth-of-type(2)[title] "old sM_-_b_-headingId" => "next sM_-_b_-headingId"
UPDATE: input:nth-of-type(3)[title] "old cM_0" => "next cM_0"
```

# Update checkReferences

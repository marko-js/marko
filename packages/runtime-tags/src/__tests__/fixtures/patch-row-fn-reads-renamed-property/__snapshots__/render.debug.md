# Render `{"users":[{"id":1,"name":"Ada"}]}`
```html
<button
  class="open"
>
  open
</button>
<button
  class="select"
>
  select
</button>
<p />
```

# Update
```js
document.querySelector(".open").click();
```
```html
<button
  class="open"
>
  open
</button>
<i>
  Hi Ada
</i>
<button
  class="select"
>
  select
</button>
<p />
```
## Change
```
INSERT: i
UPDATE: i::text " " => "Hi Ada"
```

# Update `{"users":[{"id":1,"name":"Bob"}]}`
```html
<button
  class="open"
>
  open
</button>
<i>
  Hi Bob
</i>
<button
  class="select"
>
  select
</button>
<p />
```
## Change
```
UPDATE: i::text "Hi Ada" => "Hi Bob"
```

# Update
```js
document.querySelector(".select").click();
```
```html
<button
  class="open"
>
  open
</button>
<i>
  Hi Bob
</i>
<button
  class="select"
>
  select
</button>
<p>
  Bob
</p>
```
## Change
```
UPDATE: p::text "" => "Bob"
```

# Render
```html
<button
  class="section"
>
  section
</button>
<button
  class="show"
>
  show
</button>
<button
  class="child"
>
  child
</button>
<p />
<button
  class="const"
>
  const
</button>
<button
  class="picked"
>
  picked
</button>
<button
  class="flip"
>
  flip
</button>
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="section"
>
  section
</button>
<button
  class="show"
>
  show
</button>
<button
  class="child"
>
  child
</button>
<p>
  a c
</p>
<button
  class="const"
>
  const
</button>
<button
  class="picked"
>
  picked
</button>
<button
  class="flip"
>
  flip
</button>
```
## Change
```
UPDATE: p::text "" => "a c"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="section"
>
  section
</button>
<button
  class="show"
>
  show
</button>
<button
  class="child"
>
  child
</button>
<p>
  a c, a p
</p>
<button
  class="const"
>
  const
</button>
<button
  class="picked"
>
  picked
</button>
<button
  class="flip"
>
  flip
</button>
```
## Change
```
UPDATE: p::text "a c" => "a c, a p"
```

# Update
```js
document.querySelector(selector).click();
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="section"
>
  section
</button>
<button
  class="show"
>
  show
</button>
<button
  class="child"
>
  child
</button>
<p>
  a c, a p, b p
</p>
<button
  class="const"
>
  const
</button>
<button
  class="picked"
>
  picked
</button>
<button
  class="flip"
>
  flip
</button>
```
## Change
```
UPDATE: p::text "a c, a p" => "a c, a p, b p"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="section"
>
  section
</button>
<button
  class="show"
>
  show
</button>
<button
  class="child"
>
  child
</button>
<p>
  a c, a p, b p, b s
</p>
<button
  class="const"
>
  const
</button>
<button
  class="picked"
>
  picked
</button>
<button
  class="flip"
>
  flip
</button>
```
## Change
```
UPDATE: p::text "a c, a p, b p" => "a c, a p, b p, b s"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="section"
>
  section
</button>
<button
  class="show"
>
  show
</button>
<button
  class="child"
>
  child
</button>
<p>
  a c, a p, b p, b s, a d
</p>
<button
  class="const"
>
  const
</button>
<button
  class="picked"
>
  picked
</button>
<button
  class="flip"
>
  flip
</button>
```
## Change
```
UPDATE: p::text "a c, a p, b p, b s" => "a c, a p, b p, b s, a d"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="section"
>
  section
</button>
<button
  class="created"
>
  created
</button>
<button
  class="show"
>
  show
</button>
<button
  class="child"
>
  child
</button>
<p>
  a c, a p, b p, b s, a d
</p>
<button
  class="const"
>
  const
</button>
<button
  class="picked"
>
  picked
</button>
<button
  class="flip"
>
  flip
</button>
```
## Change
```
INSERT: .created
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="section"
>
  section
</button>
<button
  class="created"
>
  created
</button>
<button
  class="show"
>
  show
</button>
<button
  class="child"
>
  child
</button>
<p>
  a c, a p, b p, b s, a d, a n
</p>
<button
  class="const"
>
  const
</button>
<button
  class="picked"
>
  picked
</button>
<button
  class="flip"
>
  flip
</button>
```
## Change
```
UPDATE: p::text "a c, a p, b p, b s, a d" => "a c, a p, b p, b s, a d, a n"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="section"
>
  section
</button>
<button
  class="created"
>
  created
</button>
<button
  class="show"
>
  show
</button>
<button
  class="child"
>
  child
</button>
<p>
  a c, a p, b p, b s, a d, a n, a c
</p>
<button
  class="const"
>
  const
</button>
<button
  class="picked"
>
  picked
</button>
<button
  class="flip"
>
  flip
</button>
```
## Change
```
UPDATE: p::text "a c, a p, b p, b s, a d, a n" => "a c, a p, b p, b s, a d, a n, a c"
```

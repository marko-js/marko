# Render `{"show":false}`
```html
<button>
  +
</button>
<p
  title="1!1"
/>
<output>
  1
</output>
<button
  class="set"
>
  set
</button>
```

# Update `{"show":true}`
```html
<button>
  +
</button>
<p
  title="1!1"
>
  true
</p>
<output>
  1
</output>
<button
  class="set"
>
  set
</button>
```
## Change
```
UPDATE: p::text "" => "true"
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  +
</button>
<p
  title="2!2"
>
  true
</p>
<output>
  1
</output>
<button
  class="set"
>
  set
</button>
```
## Change
```
UPDATE: p[title] "1!1" => "2!2"
```

# Update
```js
doc.querySelector(".set").click();
```
```html
<button>
  +
</button>
<p
  title="2!2"
>
  true
</p>
<output>
  2
</output>
<button
  class="set"
>
  set
</button>
```
## Change
```
UPDATE: output::text "1" => "2"
```

# Update
```js
doc.querySelector(".set").click();
```
```html
<button>
  +
</button>
<p
  title="2!2"
>
  true
</p>
<output>
  3
</output>
<button
  class="set"
>
  set
</button>
```
## Change
```
UPDATE: output::text "2" => "3"
```

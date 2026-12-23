# Render
```html
<button>
  +
</button>
<button>
  !
</button>
<button>
  Show
</button>
<p>
  true!1
</p>
<em>
  true!1
</em>
<strong>
  true!1
</strong>
<button>
  Test
</button>
<p>
  true!1
</p>
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  +
</button>
<button>
  !
</button>
<button>
  Show
</button>
<p>
  true!2
</p>
<em>
  true!2
</em>
<i>
  true!
</i>
<strong>
  true!2
</strong>
<button>
  Test
</button>
<p>
  true!2
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)::text "true!1" => "true!2"
UPDATE: em::text "true!1" => "true!2"
INSERT: i
UPDATE: i::text " " => "true!"
UPDATE: strong::text "true!1" => "true!2"
UPDATE: p:nth-of-type(2)::text "true!1" => "true!2"
```

# Update
```js
doc.querySelectorAll("button")[1].click();
```
```html
<button>
  +
</button>
<button>
  !
</button>
<button>
  Show
</button>
<p>
  true!2
</p>
<em>
  true!!2
</em>
<i>
  true!!
</i>
<strong>
  true!!2
</strong>
<button>
  Test
</button>
<p>
  true!2
</p>
```
## Change
```
UPDATE: em::text "true!2" => "true!!2"
UPDATE: i::text "true!" => "true!!"
UPDATE: strong::text "true!2" => "true!!2"
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  +
</button>
<button>
  !
</button>
<button>
  Show
</button>
<p>
  true!3
</p>
<em>
  true!!3
</em>
<i>
  true!!
</i>
<strong>
  true!!3
</strong>
<button>
  Test
</button>
<p>
  true!3
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)::text "true!2" => "true!3"
UPDATE: em::text "true!!2" => "true!!3"
UPDATE: strong::text "true!!2" => "true!!3"
UPDATE: p:nth-of-type(2)::text "true!2" => "true!3"
```

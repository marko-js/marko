# Render
```html
<button
  class="fill"
>
  fill
</button>
<button
  class="select"
>
  select
</button>
<button
  class="clear"
>
  clear
</button>
<button
  class="prepend"
>
  prepend
</button>
<ul>
  <li
    class="row"
  />
  <li
    class="row"
  >
    1
  </li>
  <li
    class="row"
  >
    2
  </li>
</ul>
```

# Update countToggles

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="fill"
>
  fill
</button>
<button
  class="select"
>
  select
</button>
<button
  class="clear"
>
  clear
</button>
<button
  class="prepend"
>
  prepend
</button>
<ul>
  <li
    class="row"
  />
  <li
    class="row active"
    data-active=""
  >
    1
  </li>
</ul>
```
## Change
```
REMOVE: ul > li
UPDATE: .row.active[class] "row" => "row active"
UPDATE: .row.active[data-active] null => ""
```

# Update checkToggles

# Update reselect

# Update checkToggles

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="fill"
>
  fill
</button>
<button
  class="select"
>
  select
</button>
<button
  class="clear"
>
  clear
</button>
<button
  class="prepend"
>
  prepend
</button>
<ul>
  <li
    class="row"
  />
  <li
    class="row"
  >
    1
  </li>
  <li
    class="row"
  >
    2
  </li>
</ul>
```
## Change
```
UPDATE: ul > li:nth-of-type(2)[class] "row active" => "row"
UPDATE: ul > li:nth-of-type(2)[data-active] "" => null
INSERT: ul > li:nth-of-type(3)
```

# Update checkToggles

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="fill"
>
  fill
</button>
<button
  class="select"
>
  select
</button>
<button
  class="clear"
>
  clear
</button>
<button
  class="prepend"
>
  prepend
</button>
<ul />
```
## Change
```
REMOVE: ul > :is(li, li, li)
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="fill"
>
  fill
</button>
<button
  class="select"
>
  select
</button>
<button
  class="clear"
>
  clear
</button>
<button
  class="prepend"
>
  prepend
</button>
<ul>
  <li
    class="row"
  >
    1
  </li>
  <li
    class="row"
  >
    0
  </li>
</ul>
```
## Change
```
INSERT: ul > li:nth-of-type(1)
INSERT: ul > li:nth-of-type(2)
```

# Update checkToggles

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="fill"
>
  fill
</button>
<button
  class="select"
>
  select
</button>
<button
  class="clear"
>
  clear
</button>
<button
  class="prepend"
>
  prepend
</button>
<ul>
  <li
    class="row active"
    data-active=""
  >
    1
  </li>
  <li
    class="row"
  >
    0
  </li>
</ul>
```
## Change
```
UPDATE: .row.active[class] "row" => "row active"
UPDATE: .row.active[data-active] null => ""
```

# Update checkToggles

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="fill"
>
  fill
</button>
<button
  class="select"
>
  select
</button>
<button
  class="clear"
>
  clear
</button>
<button
  class="prepend"
>
  prepend
</button>
<ul />
```
## Change
```
REMOVE: ul > :is(li, li)
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="fill"
>
  fill
</button>
<button
  class="select"
>
  select
</button>
<button
  class="clear"
>
  clear
</button>
<button
  class="prepend"
>
  prepend
</button>
<ul>
  <li
    class="row active"
    data-active=""
  >
    1
  </li>
  <li
    class="row"
  >
    0
  </li>
</ul>
```
## Change
```
INSERT: .row.active
UPDATE: .row.active[class] "row" => "row active"
UPDATE: .row.active[data-active] null => ""
INSERT: ul > li:nth-of-type(2)
```

# Update checkToggles

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="fill"
>
  fill
</button>
<button
  class="select"
>
  select
</button>
<button
  class="clear"
>
  clear
</button>
<button
  class="prepend"
>
  prepend
</button>
<ul>
  <li
    class="row active"
    data-active=""
  >
    2
  </li>
  <li
    class="row"
  >
    1
  </li>
</ul>
```
## Change
```
REMOVE: ul > li
INSERT: .row.active
UPDATE: .row.active[class] "row" => "row active"
UPDATE: .row.active[data-active] null => ""
UPDATE: ul > li:nth-of-type(2)[class] "row active" => "row"
UPDATE: ul > li:nth-of-type(2)[data-active] "" => null
```

# Update checkToggles

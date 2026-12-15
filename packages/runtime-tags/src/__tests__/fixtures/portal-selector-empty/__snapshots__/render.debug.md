# Render
```html
<button
  id="go"
>
  toggle
</button>
<section>
  <span>
    static
  </span>
</section>
<section />
<aside>
  <span>
    dynamic
  </span>
</aside>
<aside />
<div
  data-to="#a"
  id="a"
>
  <span>
    moved
  </span>
</div>
<div
  class="next"
/>
<div
  class="next"
/>
```

# Update
```js
document.getElementById("go").click();
```
```html
<button
  id="go"
>
  toggle
</button>
<section
  data-on=""
>
  <span>
    static
  </span>
</section>
<section />
<aside
  data-on=""
>
  <span>
    dynamic
  </span>
</aside>
<aside />
<div
  id="a"
/>
<div
  class="next"
  data-to=".next:empty"
>
  <span>
    moved
  </span>
</div>
<div
  class="next"
/>
```
## Change
```
UPDATE: section:nth-of-type(1)[data-on] null => ""
UPDATE: aside:nth-of-type(1)[data-on] null => ""
UPDATE: #a[data-to] "#a" => null
REMOVE: #a > span
UPDATE: div:nth-of-type(2)[data-to] null => ".next:empty"
INSERT: div:nth-of-type(2) > span
```

# Update
```js
for (const tag of ["section", "aside", ".next"]) {
  const [first, second] = document.querySelectorAll(tag);
  const attr = tag === ".next" ? "data-to" : "data-on";
  assert.ok(first.firstElementChild);
  assert.ok(first.hasAttribute(attr));
  assert.equal(second.hasAttribute(attr), false);
}
```

# Update
```js
document.getElementById("go").click();
```
```html
<button
  id="go"
>
  toggle
</button>
<section>
  <span>
    static
  </span>
</section>
<section />
<aside>
  <span>
    dynamic
  </span>
</aside>
<aside />
<div
  data-to="#a"
  id="a"
>
  <span>
    moved
  </span>
</div>
<div
  class="next"
/>
<div
  class="next"
/>
```
## Change
```
UPDATE: section:nth-of-type(1)[data-on] "" => null
UPDATE: aside:nth-of-type(1)[data-on] "" => null
UPDATE: #a[data-to] null => "#a"
INSERT: #a > span
UPDATE: div:nth-of-type(2)[data-to] ".next:empty" => null
REMOVE: div:nth-of-type(2) > span
```

# Update
```js
assert.equal(document.querySelector("[data-on]"), null);
assert.equal(document.querySelector("[data-to]").id, "a");
```

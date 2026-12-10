# Render `{"on":false,"as":"div","title":"t"}`
```html
<button
  class="id"
>
  id
</button>
```

# Update `{"on":true,"as":"div","title":"t"}`
```html
<div
  class="foo"
  id="a"
  title="t"
>
  Div
</div>
<button
  class="id"
>
  id
</button>
```
## Change
```
INSERT: #a
UPDATE: #a[class] null => "foo"
UPDATE: #a[id] null => "a"
UPDATE: #a[title] null => "t"
INSERT: #a::text("default")
REMOVE: #a::text("default")
INSERT: #a::text("Div")
```

# Update
```js
d.querySelector("button.id").click();
```
```html
<div
  class="foo"
  id="a!"
  title="t"
>
  Div
</div>
<button
  class="id"
>
  id
</button>
```
## Change
```
UPDATE: #a![id] "a" => "a!"
```

# Update `{"on":true,"as":"span","title":"t2"}`
```html
<span
  class="foo"
  id="a!"
  title="t2"
>
  Div
</span>
<button
  class="id"
>
  id
</button>
```
## Change
```
REMOVE: #a!
INSERT: #a!
UPDATE: #a![class] null => "foo"
UPDATE: #a![id] null => "a!"
UPDATE: #a![title] null => "t2"
INSERT: #a!::text("Div")
```

# Update
```js
d.querySelector("button.id").click();
```
```html
<span
  class="foo"
  id="a!!"
  title="t2"
>
  Div
</span>
<button
  class="id"
>
  id
</button>
```
## Change
```
UPDATE: #a!![id] "a!" => "a!!"
```

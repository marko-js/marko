# Render `{"show":true,"items":[1,2],"a":"a1","b":"a1b"}`
```html
<button
  class="n"
>
  n
</button>
<p
  class="j"
>
  a10
</p>
<div
  class="e"
  data-runs="1"
>
  a1
</div>
```

# Update `{"show":true,"items":[1,2],"a":"a2","b":"a2b"}`
```html
<button
  class="n"
>
  n
</button>
<p
  class="j"
>
  a20
</p>
<div
  class="e"
  data-runs="2"
>
  a2
</div>
```
## Change
```
UPDATE: .j::text "a10" => "a20"
UPDATE: .e[data-runs] "1" => "2"
REMOVE: .e::text("a1")
INSERT: .e::text("a2")
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="n"
>
  n
</button>
<p
  class="j"
>
  a21
</p>
<div
  class="e"
  data-runs="2"
>
  a2
</div>
```
## Change
```
UPDATE: .j::text "a20" => "a21"
```

# Update `{"show":false,"items":[1,2],"a":"a3","b":"a3b"}`
## Change
```
REMOVE: button
REMOVE: div
REMOVE: p
```

# Update `{"show":true,"items":[1,2],"a":"a4","b":"a4b"}`
```html
<button
  class="n"
>
  n
</button>
<p
  class="j"
>
  a40
</p>
<div
  class="e"
  data-runs="1"
>
  a4
</div>
```
## Change
```
INSERT: .n, .j, .e
UPDATE: .j::text " " => "a40"
UPDATE: .e[data-runs] null => "1"
INSERT: .e::text("a4")
```

# Update `{"show":true,"items":[1,2],"a":"a5","b":"a5b"}`
```html
<button
  class="n"
>
  n
</button>
<p
  class="j"
>
  a50
</p>
<div
  class="e"
  data-runs="2"
>
  a5
</div>
```
## Change
```
UPDATE: .j::text "a40" => "a50"
UPDATE: .e[data-runs] "1" => "2"
REMOVE: .e::text("a4")
INSERT: .e::text("a5")
```

# Update `{"show":true,"items":[1,2],"a":"a6","b":"a6b"}`
```html
<button
  class="n"
>
  n
</button>
<p
  class="j"
>
  a60
</p>
<div
  class="e"
  data-runs="3"
>
  a6
</div>
```
## Change
```
UPDATE: .j::text "a50" => "a60"
UPDATE: .e[data-runs] "2" => "3"
REMOVE: .e::text("a5")
INSERT: .e::text("a6")
```

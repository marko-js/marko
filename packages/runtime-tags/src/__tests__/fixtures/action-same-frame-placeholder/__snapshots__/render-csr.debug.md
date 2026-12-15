# Render
```html
<p>
  idle
</p>
<button
  class="plain"
>
  plain
</button>
<button
  class="load"
>
  load
</button>
```

# Update load
```html
<p>
  pending
</p>
<button
  class="plain"
>
  plain
</button>
<button
  class="load"
>
  load
</button>
<i>
  other loading
</i>
<b>
  first
</b>
```
## Change
```
INSERT: u
REMOVE: u
UPDATE: p::text "idle" => "pending"
INSERT: i
INSERT: b
UPDATE: b::text " " => "first"
UPDATE: #document-fragment > u::text " " => "other"
```

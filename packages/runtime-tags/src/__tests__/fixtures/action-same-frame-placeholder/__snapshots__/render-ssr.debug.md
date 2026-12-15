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
<u>
  other
</u>
<b>
  first
</b>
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
REMOVE: u
UPDATE: p::text "idle" => "pending"
INSERT: i
```

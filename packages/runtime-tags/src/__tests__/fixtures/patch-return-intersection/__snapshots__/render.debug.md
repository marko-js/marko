# Render
```html
<button>
  +
</button>
<p>
  1!1
</p>
<em>
  1!?1
</em>
<b>
  1!1
</b>
<i>
  1!
</i>
<strong>
  1!?1
</strong>
<p>
  1!11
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
<p>
  2!2
</p>
<em>
  2!?2
</em>
<b>
  2!2
</b>
<i>
  2!
</i>
<strong>
  2!?2
</strong>
<p>
  2!22
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)::text "1!1" => "2!2"
UPDATE: em::text "1!?1" => "2!?2"
UPDATE: b::text "1!1" => "2!2"
UPDATE: i::text "1!" => "2!"
UPDATE: strong::text "1!?1" => "2!?2"
UPDATE: p:nth-of-type(2)::text "1!11" => "2!22"
```

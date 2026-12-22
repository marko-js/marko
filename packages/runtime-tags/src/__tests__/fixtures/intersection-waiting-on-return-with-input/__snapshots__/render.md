# Render
```html
<button>
  +
</button>
<p>
  1!1
</p>
<em>
  true!1
</em>
<strong>
  1!?1
</strong>
<b>
  3
</b>
<u>
  4
</u>
<small>
  1!1
</small>
<s>
  3
</s>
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
  true!2
</em>
<i>
  true!
</i>
<strong>
  2!?2
</strong>
<b>
  6
</b>
<u>
  8
</u>
<small>
  2!2
</small>
<s>
  6
</s>
```
## Change
```
UPDATE: p::text "1!1" => "2!2"
UPDATE: em::text "true!1" => "true!2"
INSERT: i
UPDATE: i::text " " => "true!"
UPDATE: strong::text "1!?1" => "2!?2"
UPDATE: b::text "3" => "6"
UPDATE: u::text "4" => "8"
UPDATE: small::text "1!1" => "2!2"
UPDATE: s::text "3" => "6"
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
  3!3
</p>
<em>
  true!3
</em>
<i>
  true!
</i>
<strong>
  3!?3
</strong>
<b>
  9
</b>
<u>
  12
</u>
<small>
  3!3
</small>
<s>
  9
</s>
```
## Change
```
UPDATE: p::text "2!2" => "3!3"
UPDATE: em::text "true!2" => "true!3"
UPDATE: strong::text "2!?2" => "3!?3"
UPDATE: b::text "6" => "9"
UPDATE: u::text "8" => "12"
UPDATE: small::text "2!2" => "3!3"
UPDATE: s::text "6" => "9"
```

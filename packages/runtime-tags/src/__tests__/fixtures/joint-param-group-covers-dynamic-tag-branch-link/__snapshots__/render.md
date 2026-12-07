# Render
```html
<button
  class="inc"
>
  +
</button>
<section>
  <i>
    one c
  </i>
  <p>
    c
  </p>
</section>
<section>
  <i>
    one i0
  </i>
  <p>
    i0
  </p>
</section>
<section>
  <i>
    one c
  </i>
  <p>
    c
  </p>
</section>
<section>
  <i>
    one c
  </i>
  <p>
    c
  </p>
</section>
<section>
  <i>
    one c
  </i>
  <p>
    c
  </p>
</section>
<section>
  <b>
    two true
  </b>
  <p>
    true
  </p>
</section>
<section>
  <i>
    one i0
  </i>
  <p>
    i0
  </p>
</section>
<section>
  <b>
    two true
  </b>
  <p>
    true
  </p>
</section>
```

# Update
```js
document.querySelector("button.inc").click();
```
```html
<button
  class="inc"
>
  +
</button>
<section>
  <b>
    two c
  </b>
  <p>
    c
  </p>
</section>
<section>
  <i>
    one i1
  </i>
  <p>
    i1
  </p>
</section>
<section>
  <i>
    one c
  </i>
  <p>
    c
  </p>
</section>
<section>
  <b>
    two c
  </b>
  <p>
    c
  </p>
</section>
<section>
  <b>
    two false
  </b>
  <p>
    false
  </p>
</section>
<section>
  <i>
    one i1
  </i>
  <p>
    i1
  </p>
</section>
<section>
  <b>
    two true
  </b>
  <p>
    true
  </p>
</section>
```
## Change
```
REMOVE: section
REMOVE: section:nth-of-type(1) > i
INSERT: section:nth-of-type(1) > b
UPDATE: section:nth-of-type(1) > b::text@4 "" => "c"
UPDATE: section:nth-of-type(2) > i::text@4 "i0" => "i1"
UPDATE: section:nth-of-type(2) > p::text "i0" => "i1"
REMOVE: section:nth-of-type(4) > i
INSERT: section:nth-of-type(4) > b
UPDATE: section:nth-of-type(4) > b::text@4 "" => "c"
UPDATE: section:nth-of-type(5) > b::text@4 "true" => "false"
UPDATE: section:nth-of-type(5) > p::text "true" => "false"
UPDATE: section:nth-of-type(6) > i::text@4 "i0" => "i1"
UPDATE: section:nth-of-type(6) > p::text "i0" => "i1"
```

# Update
```js
document.querySelector("button.inc").click();
```
```html
<button
  class="inc"
>
  +
</button>
<section>
  <i>
    one c
  </i>
  <p>
    c
  </p>
</section>
<section>
  <i>
    one i2
  </i>
  <p>
    i2
  </p>
</section>
<section>
  <i>
    one c
  </i>
  <p>
    c
  </p>
</section>
<section>
  <i>
    one c
  </i>
  <p>
    c
  </p>
</section>
<section>
  <i>
    one c
  </i>
  <p>
    c
  </p>
</section>
<section>
  <b>
    two true
  </b>
  <p>
    true
  </p>
</section>
<section>
  <i>
    one i2
  </i>
  <p>
    i2
  </p>
</section>
<section>
  <b>
    two true
  </b>
  <p>
    true
  </p>
</section>
```
## Change
```
REMOVE: section:nth-of-type(1) > b
INSERT: section:nth-of-type(1) > i
UPDATE: section:nth-of-type(1) > i::text@4 "" => "c"
UPDATE: section:nth-of-type(2) > i::text@4 "i1" => "i2"
UPDATE: section:nth-of-type(2) > p::text "i1" => "i2"
INSERT: section:nth-of-type(3)
INSERT: section:nth-of-type(3) > i
UPDATE: section:nth-of-type(3) > i::text@4 "" => "c"
INSERT: section:nth-of-type(3) > p
UPDATE: section:nth-of-type(3) > p::text " " => "c"
REMOVE: section:nth-of-type(5) > b
INSERT: section:nth-of-type(5) > i
UPDATE: section:nth-of-type(5) > i::text@4 "" => "c"
UPDATE: section:nth-of-type(6) > b::text@4 "false" => "true"
UPDATE: section:nth-of-type(6) > p::text "false" => "true"
UPDATE: section:nth-of-type(7) > i::text@4 "i1" => "i2"
UPDATE: section:nth-of-type(7) > p::text "i1" => "i2"
```

# Update
```js
document.querySelector("button.inc").click();
```
```html
<button
  class="inc"
>
  +
</button>
<section>
  <b>
    two c
  </b>
  <p>
    c
  </p>
</section>
<section>
  <i>
    one i3
  </i>
  <p>
    i3
  </p>
</section>
<section>
  <i>
    one c
  </i>
  <p>
    c
  </p>
</section>
<section>
  <b>
    two c
  </b>
  <p>
    c
  </p>
</section>
<section>
  <b>
    two false
  </b>
  <p>
    false
  </p>
</section>
<section>
  <i>
    one i3
  </i>
  <p>
    i3
  </p>
</section>
<section>
  <b>
    two true
  </b>
  <p>
    true
  </p>
</section>
```
## Change
```
REMOVE: section
REMOVE: section:nth-of-type(1) > i
INSERT: section:nth-of-type(1) > b
UPDATE: section:nth-of-type(1) > b::text@4 "" => "c"
UPDATE: section:nth-of-type(2) > i::text@4 "i2" => "i3"
UPDATE: section:nth-of-type(2) > p::text "i2" => "i3"
REMOVE: section:nth-of-type(4) > i
INSERT: section:nth-of-type(4) > b
UPDATE: section:nth-of-type(4) > b::text@4 "" => "c"
UPDATE: section:nth-of-type(5) > b::text@4 "true" => "false"
UPDATE: section:nth-of-type(5) > p::text "true" => "false"
UPDATE: section:nth-of-type(6) > i::text@4 "i2" => "i3"
UPDATE: section:nth-of-type(6) > p::text "i2" => "i3"
```

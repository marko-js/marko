# Render `{"label":"a"}`
```html
<p>
  if a
</p>
<p>
  for a
</p>
<div>
  <p>
    tag a
  </p>
</div>
<div>
  <p>
    own a
  </p>
</div>
<p>
  if a
</p>
<p>
  for a
</p>
<div>
  <p>
    tag a
  </p>
</div>
<div>
  <p>
    own a
  </p>
</div>
<button>
  +
</button>
```

# Update `{"label":"b"}`
```html
<p>
  if b
</p>
<p>
  for b
</p>
<div>
  <p>
    tag b
  </p>
</div>
<div>
  <p>
    own b
  </p>
</div>
<p>
  if b
</p>
<p>
  for b
</p>
<div>
  <p>
    tag b
  </p>
</div>
<div>
  <p>
    own b
  </p>
</div>
<button>
  +
</button>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@3 "a" => "b"
UPDATE: p:nth-of-type(2)::text@4 "a" => "b"
UPDATE: div:nth-of-type(1) > p::text@4 "a" => "b"
UPDATE: div:nth-of-type(2) > p::text@4 "a" => "b"
UPDATE: p:nth-of-type(3)::text@3 "a" => "b"
UPDATE: p:nth-of-type(4)::text@4 "a" => "b"
UPDATE: div:nth-of-type(3) > p::text@4 "a" => "b"
UPDATE: div:nth-of-type(4) > p::text@4 "a" => "b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<section>
  <p>
    tag b
  </p>
</section>
<section>
  <p>
    own b
  </p>
</section>
<section>
  <p>
    tag b
  </p>
</section>
<section>
  <p>
    own b
  </p>
</section>
<button>
  +
</button>
```
## Change
```
REMOVE: div
REMOVE: div
REMOVE: div
REMOVE: div
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
INSERT: section:nth-of-type(1)
INSERT: section:nth-of-type(1) > p
UPDATE: section:nth-of-type(1) > p::text@4 "" => "b"
INSERT: section:nth-of-type(2)
UPDATE: section:nth-of-type(2) > p::text@4 "" => "b"
INSERT: section:nth-of-type(3)
INSERT: section:nth-of-type(3) > p
UPDATE: section:nth-of-type(3) > p::text@4 "" => "b"
INSERT: section:nth-of-type(4)
UPDATE: section:nth-of-type(4) > p::text@4 "" => "b"
```

# Update `{"label":"c"}`
```html
<section>
  <p>
    tag c
  </p>
</section>
<section>
  <p>
    own c
  </p>
</section>
<section>
  <p>
    tag c
  </p>
</section>
<section>
  <p>
    own c
  </p>
</section>
<button>
  +
</button>
```
## Change
```
UPDATE: section:nth-of-type(1) > p::text@4 "b" => "c"
UPDATE: section:nth-of-type(2) > p::text@4 "b" => "c"
UPDATE: section:nth-of-type(3) > p::text@4 "b" => "c"
UPDATE: section:nth-of-type(4) > p::text@4 "b" => "c"
```

# Update
```js
document.querySelector("button").click();
```
```html
<p>
  if c
</p>
<p>
  for c
</p>
<div>
  <p>
    tag c
  </p>
</div>
<div>
  <p>
    own c
  </p>
</div>
<p>
  if c
</p>
<p>
  for c
</p>
<div>
  <p>
    tag c
  </p>
</div>
<div>
  <p>
    own c
  </p>
</div>
<button>
  +
</button>
```
## Change
```
REMOVE: section
REMOVE: section
REMOVE: section
REMOVE: section
INSERT: p:nth-of-type(1)
UPDATE: p:nth-of-type(1)::text@3 "" => "c"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text@4 "" => "c"
INSERT: div:nth-of-type(1)
INSERT: div:nth-of-type(1) > p
UPDATE: div:nth-of-type(1) > p::text@4 "" => "c"
INSERT: div:nth-of-type(2)
UPDATE: div:nth-of-type(2) > p::text@4 "" => "c"
INSERT: p:nth-of-type(3)
UPDATE: p:nth-of-type(3)::text@3 "" => "c"
INSERT: p:nth-of-type(4)
UPDATE: p:nth-of-type(4)::text@4 "" => "c"
INSERT: div:nth-of-type(3)
INSERT: div:nth-of-type(3) > p
UPDATE: div:nth-of-type(3) > p::text@4 "" => "c"
INSERT: div:nth-of-type(4)
UPDATE: div:nth-of-type(4) > p::text@4 "" => "c"
```

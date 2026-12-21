# Render `{"a":false,"b":false}`
```html
<button>
  1
</button>
```

# Update `{"a":true,"b":false}`
```html
<span
  class="out"
>
  1
</span>
<button>
  1
</button>
```
## Change
```
INSERT: .out
UPDATE: .out::text " " => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span
  class="out"
>
  2
</span>
<button>
  2
</button>
```
## Change
```
UPDATE: .out::text "1" => "2"
UPDATE: button::text "1" => "2"
```

# Update `{"a":true,"b":true}`
```html
<span
  class="in"
>
  2:2:2
</span>
<span
  class="out"
>
  2
</span>
<button>
  2
</button>
```
## Change
```
INSERT: .in
UPDATE: .in::text@0 "" => "2"
UPDATE: .in::text@2 "" => "2"
UPDATE: .in::text@4 "" => "2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span
  class="in"
>
  3:3:3
</span>
<span
  class="out"
>
  3
</span>
<button>
  3
</button>
```
## Change
```
UPDATE: .in::text@0 "2" => "3"
UPDATE: .in::text@2 "2" => "3"
UPDATE: .in::text@4 "2" => "3"
UPDATE: .out::text "2" => "3"
UPDATE: button::text "2" => "3"
```

# Update `{"a":false,"b":true}`
```html
<button>
  3
</button>
```
## Change
```
REMOVE: span
REMOVE: span
```

# Update `{"a":true,"b":true}`
```html
<span
  class="in"
>
  3:3:3
</span>
<span
  class="out"
>
  3
</span>
<button>
  3
</button>
```
## Change
```
INSERT: .in, .out
UPDATE: .in::text@0 "" => "3"
UPDATE: .in::text@2 "" => "3"
UPDATE: .in::text@4 "" => "3"
UPDATE: .out::text " " => "3"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span
  class="in"
>
  4:4:4
</span>
<span
  class="out"
>
  4
</span>
<button>
  4
</button>
```
## Change
```
UPDATE: .in::text@0 "3" => "4"
UPDATE: .in::text@2 "3" => "4"
UPDATE: .in::text@4 "3" => "4"
UPDATE: .out::text "3" => "4"
UPDATE: button::text "3" => "4"
```

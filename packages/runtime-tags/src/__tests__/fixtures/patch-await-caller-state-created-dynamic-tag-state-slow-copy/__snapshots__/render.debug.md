# Render `{"show":false,"tag":"i","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"tag":"b","promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="em"
>
  em
</button>
<b
  class="named"
>
  named
</b>
<p>
  a
</p>
```
## Change
```
INSERT: .em, p
INSERT: .named
UPDATE: .named[class] null => "named"
UPDATE: p::text " " => "a"
```

# Update
```js
document.querySelector("button.em").click();
```
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="em"
>
  em
</button>
<em
  class="named"
>
  named
</em>
<p>
  a
</p>
```
## Change
```
REMOVE: .named
INSERT: .named
UPDATE: .named[class] null => "named"
```

# Update
```js
document.querySelector("button.swap").click();
```
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="em"
>
  em
</button>
<em
  class="named"
>
  named
</em>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```

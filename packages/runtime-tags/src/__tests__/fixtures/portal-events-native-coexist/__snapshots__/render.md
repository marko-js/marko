# Render
```html
<div
  id="box"
>
  <button
    id="inner-bubble"
  >
    Bubble
  </button>
  <button
    id="inner-stop"
  >
    Stop
  </button>
</div>
<button
  id="update-native"
>
  Update Native
</button>
<button
  id="toggle-native"
>
  Toggle Native
</button>
<button
  id="toggle-portal"
>
  Toggle Portal
</button>
<output />
```

# Update
```js
document.getElementById("inner-bubble").click();
```
```html
<div
  id="box"
>
  <button
    id="inner-bubble"
  >
    Bubble
  </button>
  <button
    id="inner-stop"
  >
    Stop
  </button>
</div>
<button
  id="update-native"
>
  Update Native
</button>
<button
  id="toggle-native"
>
  Toggle Native
</button>
<button
  id="toggle-portal"
>
  Toggle Portal
</button>
<output>
  inner,native:n1,portal
</output>
```
## Change
```
UPDATE: output::text "" => "inner,native:n1,portal"
```

# Update
```js
document.getElementById("update-native").click();
```

# Update
```js
document.getElementById("inner-bubble").click();
```
```html
<div
  id="box"
>
  <button
    id="inner-bubble"
  >
    Bubble
  </button>
  <button
    id="inner-stop"
  >
    Stop
  </button>
</div>
<button
  id="update-native"
>
  Update Native
</button>
<button
  id="toggle-native"
>
  Toggle Native
</button>
<button
  id="toggle-portal"
>
  Toggle Portal
</button>
<output>
  inner,native:n1,portal,inner,native:n2,portal
</output>
```
## Change
```
UPDATE: output::text "inner,native:n1,portal" => "inner,native:n1,portal,inner,native:n2,portal"
```

# Update
```js
document.getElementById("toggle-native").click();
```

# Update
```js
document.getElementById("inner-bubble").click();
```
```html
<div
  id="box"
>
  <button
    id="inner-bubble"
  >
    Bubble
  </button>
  <button
    id="inner-stop"
  >
    Stop
  </button>
</div>
<button
  id="update-native"
>
  Update Native
</button>
<button
  id="toggle-native"
>
  Toggle Native
</button>
<button
  id="toggle-portal"
>
  Toggle Portal
</button>
<output>
  inner,native:n1,portal,inner,native:n2,portal,inner,portal
</output>
```
## Change
```
UPDATE: output::text "inner,native:n1,portal,inner,native:n2,portal" => "inner,native:n1,portal,inner,native:n2,portal,inner,portal"
```

# Update
```js
document.getElementById("toggle-native").click();
```

# Update
```js
document.getElementById("inner-stop").click();
```
```html
<div
  id="box"
>
  <button
    id="inner-bubble"
  >
    Bubble
  </button>
  <button
    id="inner-stop"
  >
    Stop
  </button>
</div>
<button
  id="update-native"
>
  Update Native
</button>
<button
  id="toggle-native"
>
  Toggle Native
</button>
<button
  id="toggle-portal"
>
  Toggle Portal
</button>
<output>
  inner,native:n1,portal,inner,native:n2,portal,inner,portal,stopped
</output>
```
## Change
```
UPDATE: output::text "inner,native:n1,portal,inner,native:n2,portal,inner,portal" => "inner,native:n1,portal,inner,native:n2,portal,inner,portal,stopped"
```

# Update
```js
document.getElementById("toggle-portal").click();
```

# Update
```js
document.getElementById("inner-bubble").click();
```
```html
<div
  id="box"
>
  <button
    id="inner-bubble"
  >
    Bubble
  </button>
  <button
    id="inner-stop"
  >
    Stop
  </button>
</div>
<button
  id="update-native"
>
  Update Native
</button>
<button
  id="toggle-native"
>
  Toggle Native
</button>
<button
  id="toggle-portal"
>
  Toggle Portal
</button>
<output>
  inner,native:n1,portal,inner,native:n2,portal,inner,portal,stopped,inner,native:n2
</output>
```
## Change
```
UPDATE: output::text "inner,native:n1,portal,inner,native:n2,portal,inner,portal,stopped" => "inner,native:n1,portal,inner,native:n2,portal,inner,portal,stopped,inner,native:n2"
```

# Update
```js
document.getElementById("toggle-portal").click();
```

# Update
```js
document.getElementById("inner-bubble").click();
```
```html
<div
  id="box"
>
  <button
    id="inner-bubble"
  >
    Bubble
  </button>
  <button
    id="inner-stop"
  >
    Stop
  </button>
</div>
<button
  id="update-native"
>
  Update Native
</button>
<button
  id="toggle-native"
>
  Toggle Native
</button>
<button
  id="toggle-portal"
>
  Toggle Portal
</button>
<output>
  inner,native:n1,portal,inner,native:n2,portal,inner,portal,stopped,inner,native:n2,inner,native:n2,portal
</output>
```
## Change
```
UPDATE: output::text "inner,native:n1,portal,inner,native:n2,portal,inner,portal,stopped,inner,native:n2" => "inner,native:n1,portal,inner,native:n2,portal,inner,portal,stopped,inner,native:n2,inner,native:n2,portal"
```

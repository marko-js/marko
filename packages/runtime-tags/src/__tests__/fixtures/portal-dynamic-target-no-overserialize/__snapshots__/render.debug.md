# Render `{"target":"#a","on":true,"big":{"payload":"large"}}`
```html
<button
  class="on"
  data-big="{\"payload\":\"large\"}"
  id="a"
>
  A
</button>
<output>
  0
</output>
```

# Update
```js
document.getElementById("a").click();
```
```html
<button
  class="on"
  data-big="{\"payload\":\"large\"}"
  id="a"
>
  A
</button>
<output>
  1
</output>
```
## Change
```
UPDATE: output::text "0" => "1"
```

# Update
```js
document.getElementById("a").click();
```
```html
<button
  class="on"
  data-big="{\"payload\":\"large\"}"
  id="a"
>
  A
</button>
<output>
  2
</output>
```
## Change
```
UPDATE: output::text "1" => "2"
```

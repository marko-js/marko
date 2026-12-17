# Render
```html
<div>
  <button
    class="counter"
  >
    0
  </button>
</div>
<section>
  <button
    class="counter"
  >
    0
  </button>
</section>
<button
  id="start"
>
  Start
</button>
```

# Update
```js
document.querySelector("#start").click();
```

# Update
```js
for (const button of document.querySelectorAll(".counter"))
button.click();
```
```html
<div>
  <button
    class="counter"
  >
    1
  </button>
</div>
<section>
  <button
    class="counter"
  >
    1
  </button>
</section>
<button
  id="start"
>
  Start
</button>
```
## Change
```
UPDATE: div > button::text "0" => "1"
UPDATE: section > button::text "0" => "1"
```

# Update
```js
document.querySelector("div").remove();
```
```html
<section>
  <button
    class="counter"
  >
    1
  </button>
</section>
<button
  id="start"
>
  Start
</button>
```
## Change
```
REMOVE: div
```
## Console
```
LOG "destroyed"
```

# Update
```js
for (const button of document.querySelectorAll(".counter"))
button.click();
```
```html
<section>
  <button
    class="counter"
  >
    2
  </button>
</section>
<button
  id="start"
>
  Start
</button>
```
## Change
```
UPDATE: .counter::text "1" => "2"
```

# Update
```js
document.querySelector("section").remove();
```
```html
<button
  id="start"
>
  Start
</button>
```
## Change
```
REMOVE: section
```

# Update assertEmbedRemoved

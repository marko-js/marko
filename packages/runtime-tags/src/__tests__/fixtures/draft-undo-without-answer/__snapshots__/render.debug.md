# Render
```html
<form>
  <input
    value="source 1"
  />
  <button>
    send
  </button>
</form>
<p>
  source 1
</p>
<button
  class="source"
>
  source
</button>
```

# Update
```js
document.querySelector("form button").click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<form>
  <input
    value="source 1"
  />
  <button>
    send
  </button>
</form>
<p>
  source 1
</p>
<button
  class="source"
>
  source
</button>
```
## Change
```
UPDATE: p::text "" => "source 1"
UPDATE: p::text "source 1" => "source 1"
```

# Update
```js
document.querySelector("button.source").click();
```
```html
<form>
  <input
    default-value="source 1"
    value="source 2"
  />
  <button>
    send
  </button>
</form>
<p>
  source 2
</p>
<button
  class="source"
>
  source
</button>
```
## Change
```
UPDATE: p::text "source 1" => "source 2"
```

# Update
```js
const input = document.querySelector("input");
input.value = "hello";
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```
```html
<form>
  <input
    default-value="source 1"
    value="hello"
  />
  <button>
    send
  </button>
</form>
<p>
  hello
</p>
<button
  class="source"
>
  source
</button>
```
## Change
```
UPDATE: p::text "source 2" => "hello"
```

# Update
```js
document.querySelector("form button").click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<form>
  <input
    default-value="source 1"
    value="hello"
  />
  <button>
    send
  </button>
</form>
<p>
  hello
</p>
<button
  class="source"
>
  source
</button>
```
## Change
```
UPDATE: p::text "" => "hello"
UPDATE: p::text "hello" => "hello"
```

# Update
```js
document.querySelector("button.source").click();
```

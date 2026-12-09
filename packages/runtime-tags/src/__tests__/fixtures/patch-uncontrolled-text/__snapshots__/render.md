# Render `{"q":"a"}`
```html
<form>
  <input
    class="left"
    value="a"
  />
  <input
    class="typed"
    value="a"
  />
  <input
    class="set"
    value="a"
  />
  <textarea
    class="note"
  >
    a
  </textarea>
</form>
```

# Update
```js
const typed = document.querySelector(".typed");
typed.value = "typed";
typed.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
document.querySelector(".set").value = "set";
```

# Update `{"q":"b"}`
```html
<form>
  <input
    class="left"
    default-value="b"
    value="a"
  />
  <input
    class="typed"
    default-value="b"
    value="typed"
  />
  <input
    class="set"
    default-value="b"
    value="set"
  />
  <textarea
    class="note"
    default-value="b"
  >
    a
  </textarea>
</form>
```
## Change
```
UPDATE: .left[value] "a" => "b"
UPDATE: .typed[value] "a" => "b"
UPDATE: .set[value] "a" => "b"
REMOVE: .note::text("a")
INSERT: .note::text("b")
```

# Update `{"q":"c"}`
```html
<form>
  <input
    class="left"
    default-value="c"
    value="a"
  />
  <input
    class="typed"
    default-value="c"
    value="typed"
  />
  <input
    class="set"
    default-value="c"
    value="set"
  />
  <textarea
    class="note"
    default-value="c"
  >
    a
  </textarea>
</form>
```
## Change
```
UPDATE: .left[value] "b" => "c"
UPDATE: .typed[value] "b" => "c"
UPDATE: .set[value] "b" => "c"
REMOVE: .note::text("b")
INSERT: .note::text("c")
```

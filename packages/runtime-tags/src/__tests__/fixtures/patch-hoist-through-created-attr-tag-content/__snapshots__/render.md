# Render `{"show":false,"slug":"a"}`

# Update `{"show":true,"slug":"b"}`
```html
<form>
  <div>
    <label>
      Message
    </label>
    <textarea>
      hi
    </textarea>
    <div
      class="actions"
    >
      <button
        aria-label="Send"
        type="button"
      >
        <i>
          send
        </i>
      </button>
    </div>
  </div>
</form>
<output>
  no
</output>
```
## Change
```
INSERT: form, output
INSERT: form > div > textarea::text("hi")
UPDATE: .actions > button[aria-label] null => "Send"
UPDATE: .actions > button[type] null => "button"
INSERT: .actions > button > i
```

# Update
```js
document.querySelector("textarea").dispatchEvent(
  new document.defaultView.KeyboardEvent("keydown", {
    key: "Enter",
    bubbles: true,
    cancelable: true,
  }),
);
```
```html
<form>
  <div>
    <label>
      Message
    </label>
    <textarea>
      hi
    </textarea>
    <div
      class="actions"
    >
      <button
        aria-label="Send"
        type="button"
      >
        <i>
          send
        </i>
      </button>
    </div>
  </div>
</form>
<output>
  sent:b
</output>
```
## Change
```
UPDATE: output::text "no" => "sent:b"
```

# Update assertSent

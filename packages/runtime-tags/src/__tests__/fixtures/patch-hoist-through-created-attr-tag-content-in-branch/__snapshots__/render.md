# Render `{"messages":[{"id":"a","text":"one"},{"id":"b","text":"two"}]}`
```html
<li>
  one
</li>
<output
  data-id="a"
>
  no
</output>
<li>
  two
</li>
<output
  data-id="b"
>
  no
</output>
```

# Update `{"messages":[{"id":"a","text":"one"},{"id":"b","text":"two"}],"editId":"b"}`
```html
<li>
  one
</li>
<output
  data-id="a"
>
  no
</output>
<li>
  <form>
    <div>
      <label>
        Message
      </label>
      <textarea>
        two
      </textarea>
      <div
        class="actions"
      >
        <button
          aria-label="Cancel"
          type="button"
        >
          <i>
            x
          </i>
        </button>
        <button
          aria-label="Save"
          type="button"
        >
          <i>
            s
          </i>
        </button>
      </div>
    </div>
  </form>
</li>
<output
  data-id="b"
>
  no
</output>
```
## Change
```
REMOVE: li:nth-of-type(2)::text("two")
INSERT: li:nth-of-type(2) > form
INSERT: li:nth-of-type(2) > form > div > textarea::text("two")
UPDATE: .actions > button:nth-of-type(2)[aria-label] null => "Save"
UPDATE: .actions > button:nth-of-type(2)[type] null => "button"
INSERT: .actions > button:nth-of-type(2) > i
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
<li>
  one
</li>
<output
  data-id="a"
>
  no
</output>
<li>
  <form>
    <div>
      <label>
        Message
      </label>
      <textarea>
        two
      </textarea>
      <div
        class="actions"
      >
        <button
          aria-label="Cancel"
          type="button"
        >
          <i>
            x
          </i>
        </button>
        <button
          aria-label="Save"
          type="button"
        >
          <i>
            s
          </i>
        </button>
      </div>
    </div>
  </form>
</li>
<output
  data-id="b"
>
  save:b
</output>
```
## Change
```
UPDATE: output:nth-of-type(2)::text "no" => "save:b"
```

# Update assertSaved

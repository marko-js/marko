# Render `{"colors":["navy","crimson","tomato"]}`
```html
<div
  class="color-picker"
>
  <div
    class="color-picker-header"
    style="backgroundColor:navy"
  >
    <p>
      navy
    </p>
  </div>
  <div
    class="color-picker-footer"
  >
    <div
      class="color-picker-selection-container"
    >
      <button
        aria-label="navy"
        class="color-picker-selection"
        style="backgroundColor:navy"
        type="button"
      />
      <button
        aria-label="crimson"
        class="color-picker-selection"
        style="backgroundColor:crimson"
        type="button"
      />
      <button
        aria-label="tomato"
        class="color-picker-selection"
        style="backgroundColor:tomato"
        type="button"
      />
      <input
        aria-label="Hex value"
        placeholder="Hex value"
      />
    </div>
  </div>
</div>
```

# Update
```js
document.querySelectorAll("button")[n].click();
```
```html
<div
  class="color-picker"
>
  <div
    class="color-picker-header"
    style="backgroundColor:crimson"
  >
    <p>
      crimson
    </p>
  </div>
  <div
    class="color-picker-footer"
  >
    <div
      class="color-picker-selection-container"
    >
      <button
        aria-label="navy"
        class="color-picker-selection"
        style="backgroundColor:navy"
        type="button"
      />
      <button
        aria-label="crimson"
        class="color-picker-selection"
        style="backgroundColor:crimson"
        type="button"
      />
      <button
        aria-label="tomato"
        class="color-picker-selection"
        style="backgroundColor:tomato"
        type="button"
      />
      <input
        aria-label="Hex value"
        placeholder="Hex value"
      />
    </div>
  </div>
</div>
```
## Change
```
UPDATE: .color-picker-header[style] "background-color:navy" => "background-color: crimson;"
UPDATE: .color-picker-header > p::text "navy" => "crimson"
```

# Update `{"colors":["teal","steelblue","gold","sienna"]}`
```html
<div
  class="color-picker"
>
  <div
    class="color-picker-header"
    style="backgroundColor:crimson"
  >
    <p>
      crimson
    </p>
  </div>
  <div
    class="color-picker-footer"
  >
    <div
      class="color-picker-selection-container"
    >
      <button
        aria-label="teal"
        class="color-picker-selection"
        style="backgroundColor:teal"
        type="button"
      />
      <button
        aria-label="steelblue"
        class="color-picker-selection"
        style="backgroundColor:steelblue"
        type="button"
      />
      <button
        aria-label="gold"
        class="color-picker-selection"
        style="backgroundColor:gold"
        type="button"
      />
      <button
        aria-label="sienna"
        class="color-picker-selection"
        style="backgroundColor:sienna"
        type="button"
      />
      <input
        aria-label="Hex value"
        placeholder="Hex value"
      />
    </div>
  </div>
</div>
```
## Change
```
UPDATE: .color-picker-selection-container > button:nth-of-type(1)[aria-label] "navy" => "teal"
UPDATE: .color-picker-selection-container > button:nth-of-type(1)[style] "background-color:navy" => "background-color: teal;"
UPDATE: .color-picker-selection-container > button:nth-of-type(2)[aria-label] "crimson" => "steelblue"
UPDATE: .color-picker-selection-container > button:nth-of-type(2)[style] "background-color:crimson" => "background-color: steelblue;"
UPDATE: .color-picker-selection-container > button:nth-of-type(3)[aria-label] "tomato" => "gold"
UPDATE: .color-picker-selection-container > button:nth-of-type(3)[style] "background-color:tomato" => "background-color: gold;"
INSERT: .color-picker-selection-container > button:nth-of-type(4)
UPDATE: .color-picker-selection-container > button:nth-of-type(4)[aria-label] null => "sienna"
UPDATE: .color-picker-selection-container > button:nth-of-type(4)[style] null => "background-color: sienna;"
```

# Update
```js
document.querySelectorAll("button")[n].click();
```
```html
<div
  class="color-picker"
>
  <div
    class="color-picker-header"
    style="backgroundColor:sienna"
  >
    <p>
      sienna
    </p>
  </div>
  <div
    class="color-picker-footer"
  >
    <div
      class="color-picker-selection-container"
    >
      <button
        aria-label="teal"
        class="color-picker-selection"
        style="backgroundColor:teal"
        type="button"
      />
      <button
        aria-label="steelblue"
        class="color-picker-selection"
        style="backgroundColor:steelblue"
        type="button"
      />
      <button
        aria-label="gold"
        class="color-picker-selection"
        style="backgroundColor:gold"
        type="button"
      />
      <button
        aria-label="sienna"
        class="color-picker-selection"
        style="backgroundColor:sienna"
        type="button"
      />
      <input
        aria-label="Hex value"
        placeholder="Hex value"
      />
    </div>
  </div>
</div>
```
## Change
```
UPDATE: .color-picker-header[style] "background-color: crimson;" => "background-color: sienna;"
UPDATE: .color-picker-header > p::text "crimson" => "sienna"
```

# Update `{"colors":["black"]}`
```html
<div
  class="color-picker"
>
  <div
    class="color-picker-header"
    style="backgroundColor:sienna"
  >
    <p>
      sienna
    </p>
  </div>
  <div
    class="color-picker-footer"
  >
    <div
      class="color-picker-selection-container"
    >
      <button
        aria-label="black"
        class="color-picker-selection"
        style="backgroundColor:black"
        type="button"
      />
      <input
        aria-label="Hex value"
        placeholder="Hex value"
      />
    </div>
  </div>
</div>
```
## Change
```
REMOVE: .color-picker-selection-container > .color-picker-selection
REMOVE: .color-picker-selection-container > .color-picker-selection
REMOVE: .color-picker-selection-container > .color-picker-selection
UPDATE: .color-picker-selection[aria-label] "teal" => "black"
UPDATE: .color-picker-selection[style] "background-color: teal;" => "background-color: black;"
```

# Update
```js
document.querySelectorAll("button")[n].click();
```
```html
<div
  class="color-picker"
>
  <div
    class="color-picker-header"
    style="backgroundColor:black"
  >
    <p>
      black
    </p>
  </div>
  <div
    class="color-picker-footer"
  >
    <div
      class="color-picker-selection-container"
    >
      <button
        aria-label="black"
        class="color-picker-selection"
        style="backgroundColor:black"
        type="button"
      />
      <input
        aria-label="Hex value"
        placeholder="Hex value"
      />
    </div>
  </div>
</div>
```
## Change
```
UPDATE: .color-picker-header[style] "background-color: sienna;" => "background-color: black;"
UPDATE: .color-picker-header > p::text "sienna" => "black"
```

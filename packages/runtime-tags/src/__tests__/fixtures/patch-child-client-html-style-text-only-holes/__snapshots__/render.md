# Render `{"label":"a"}`
```html
<main>
  <div
    class="panel"
  >
    <p>
      a
    </p>
    <span>
      <b>
        0
      </b>
    </span>
    <!--n0-->
  </div>
  <button>
    +
  </button>
</main>
```

# Update `{"label":"b"}`
```html
<main>
  <div
    class="panel"
  >
    <p>
      b
    </p>
    <span>
      <b>
        0
      </b>
    </span>
    <!--n0-->
  </div>
  <button>
    +
  </button>
</main>
```
## Change
```
UPDATE: .panel > p::text "a" => "b"
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <div
    class="panel"
  >
    <p>
      b
    </p>
    <span>
      <b>
        1
      </b>
    </span>
    <!--n1-->
  </div>
  <button>
    +
  </button>
</main>
```
## Change
```
UPDATE: .sM_1::text ".sM_1~*{--M_b0:blue;}" => ".sM_1~*{--M_b0:red;}"
REMOVE: .panel > span > b
INSERT: .panel > span > b
UPDATE: .panel > #comment "n0" => "n1"
```

# Update `{"label":"c"}`
```html
<main>
  <div
    class="panel"
  >
    <p>
      c
    </p>
    <span>
      <b>
        1
      </b>
    </span>
    <!--n1-->
  </div>
  <button>
    +
  </button>
</main>
```
## Change
```
UPDATE: .panel > p::text "b" => "c"
```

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
UPDATE: .sM_1::text ".sM_1~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19child-19client-19html-19style-19text-19only-19holes-1btags-1bpanel-1amarko_0:blue;}" => ".sM_1~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19child-19client-19html-19style-19text-19only-19holes-1btags-1bpanel-1amarko_0:red;}"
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

# Render `{"color":"red"}`
```html
<svg>
  <style
    class="sM_1"
  >
    .sM_1~*{--M_a:red;}
  </style>
  <circle
    cx="5"
    cy="5"
    r="4"
  />
</svg>
<button>
  update
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<svg>
  <style
    class="sM_1"
  >
    .sM_1~*{--M_a:blue;}
  </style>
  <circle
    cx="5"
    cy="5"
    r="4"
  />
</svg>
<button>
  update
</button>
```
## Change
```
UPDATE: .sM_1::text ".sM_1~*{--M_a:red;}" => ".sM_1~*{--M_a:blue;}"
```

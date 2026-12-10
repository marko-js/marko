# Render `{"items":[{"id":"a","promise":{"value":"a0"}}],"tint":"c0","$global":{"cspNonce":"doc"}}`
```html
loading
```

# Update watchDocument

# Update `{"items":[{"id":"a","promise":{"value":"a1"}},{"id":"b","promise":{"value":"b1"}}],"tint":"c1","$global":{"cspNonce":"SECRET_patch1"}}`

# Update
```html
<section>
  <p
    class="zStream"
  >
    a1
  </p>
  <p
    class="zStream"
  >
    b1
  </p>
</section>
```
## Change
```
REMOVE: ::text("loading")
INSERT: section
INSERT: .sM_1::text(".sM_1~*{--M_b0:c1;}")
UPDATE: .sM_1::text ".sM_1~*{--M_b0:c0;}" => ".sM_1~*{--M_b0:c1;}"
INSERT: section > p:nth-of-type(1)::text("a1")
UPDATE: section > p:nth-of-type(1)::text "a0" => "a1"
```

# Update connectedWithNonce

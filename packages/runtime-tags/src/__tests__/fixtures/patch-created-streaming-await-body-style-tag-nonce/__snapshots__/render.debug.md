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
INSERT: .sM_1::text(".sM_1~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19streaming-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0:c1;}")
UPDATE: .sM_1::text ".sM_1~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19streaming-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0:c0;}" => ".sM_1~*{--M_packages-1bruntime-19tags-1bsrc-1b__tests__-1bfixtures-1bpatch-19created-19streaming-19await-19body-19style-19tag-19nonce-1btags-1bholder-1amarko_0:c1;}"
INSERT: section > p:nth-of-type(1)::text("a1")
UPDATE: section > p:nth-of-type(1)::text "a0" => "a1"
```

# Update connectedWithNonce

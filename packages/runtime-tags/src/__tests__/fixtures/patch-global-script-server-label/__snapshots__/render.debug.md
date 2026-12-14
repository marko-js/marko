# Render `{"show":true,"$global":{"user":"bob","serializedGlobals":["user"]}}`
```html
<button>
  toggle
</button>
<p
  title="bob"
>
  bob
</p>
<p
  title="bob"
>
  bob
</p>
```

# Update `{"show":true,"$global":{"user":"ann","serializedGlobals":["user"]}}`
```html
<button>
  toggle
</button>
<p
  title="ann"
>
  ann
</p>
<p
  title="ann"
>
  ann
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)[title] "bob" => "ann"
UPDATE: p:nth-of-type(1)::text "bob" => "ann"
UPDATE: p:nth-of-type(2)[title] "bob" => "ann"
UPDATE: p:nth-of-type(2)::text "bob" => "ann"
```

# Update `{"show":false,"$global":{"user":"cat","serializedGlobals":["user"]}}`
```html
<button>
  toggle
</button>
<p
  title="cat"
>
  hidden
</p>
<p
  title="cat"
>
  cat
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)[title] "ann" => "cat"
UPDATE: p:nth-of-type(1)::text "ann" => "hidden"
UPDATE: p:nth-of-type(2)[title] "ann" => "cat"
UPDATE: p:nth-of-type(2)::text "ann" => "cat"
```

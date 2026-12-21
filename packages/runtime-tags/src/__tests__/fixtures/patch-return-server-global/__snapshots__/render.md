# Render `{"sale":false,"stock":2,"$global":{"store":{"locale":"en","name":"Shop"}}}`
```html
<span
  class="badge"
>
  2 left
</span>
<a
  href="/en/similar?level=few"
>
  few at Shop
</a>
```

# Update `{"sale":true,"stock":5,"$global":{"store":{"locale":"fr","name":"Boutique"}}}`
```html
<span
  class="badge"
>
  Sale, 5 left
</span>
<a
  href="/fr/similar?level=sale"
>
  sale at Boutique
</a>
```
## Change
```
REMOVE: .badge
INSERT: .badge
UPDATE: .badge::text@6 "" => "5"
UPDATE: a[href] "/en/similar?level=few" => "/fr/similar?level=sale"
UPDATE: a::text@0 "few" => "sale"
UPDATE: a::text@8 "Shop" => "Boutique"
```

# Update `{"sale":false,"stock":8,"$global":{"store":{"locale":"en","name":"Shop"}}}`
```html
<span
  class="badge"
>
  8 left
</span>
<a
  href="/en/similar?level=plenty"
>
  plenty at Shop
</a>
```
## Change
```
REMOVE: .badge
INSERT: .badge
UPDATE: .badge::text@0 "" => "8"
UPDATE: a[href] "/fr/similar?level=sale" => "/en/similar?level=plenty"
UPDATE: a::text@0 "sale" => "plenty"
UPDATE: a::text@10 "Boutique" => "Shop"
```

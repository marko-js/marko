# Render `{"on":true,"$global":{"name":"Ada","city":"Paris","visible":true}}`
```html
<button>
  Ada: Paris (0)
</button>
```

# Update
```js
doc.querySelector("button").click();
```
```html
<button>
  Ada: Paris (1)
</button>
```
## Change
```
UPDATE: button::text@12 "0" => "1"
```

# Update `{"on":true,"$global":{"name":"Bea","city":"Lima","visible":true}}`
```html
<button>
  Bea: Lima (1)
</button>
```
## Change
```
UPDATE: button::text@0 "Ada" => "Bea"
UPDATE: button::text@5 "Paris" => "Lima"
```

# Update `{"on":false,"$global":{"name":"Bea","city":"Lima","visible":false}}`
```html
<button>
  :  ()
</button>
```
## Change
```
UPDATE: button::text "Bea" => ""
UPDATE: button::text "Lima" => ""
UPDATE: button::text "1" => ""
```

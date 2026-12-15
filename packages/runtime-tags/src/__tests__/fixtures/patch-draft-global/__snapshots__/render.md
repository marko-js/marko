# Render `{"$global":{"data":{"count":1},"serializedGlobals":["data"]}}`
```html
<p>
  Global 1 Input 1
</p>
<a
  href="/next"
>
  Next
</a>
```

# Update `{"$global":{"data":{"count":2},"serializedGlobals":["data"]}}`
```html
<p>
  Global 2 Input 2
</p>
<a
  href="/next"
>
  Next
</a>
```
## Change
```
UPDATE: p::text@7 "1" => "2"
UPDATE: p::text@15 "1" => "2"
```

# Update `{"$global":{"data":{"count":3},"serializedGlobals":["data"]}}`
```html
<p>
  Global 9 Input 9
</p>
<a
  href="/next"
>
  Next
</a>
```
## Change
```
UPDATE: p::text@7 "2" => "9"
UPDATE: p::text@15 "2" => "9"
```

# Update
```html
<p>
  Global 3 Input 3
</p>
<a
  href="/next"
>
  Next
</a>
```
## Change
```
UPDATE: p::text@7 "9" => "3"
UPDATE: p::text@15 "9" => "3"
```

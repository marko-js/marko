# Render `{"show":true}`
```html
<button>
  remove
</button>
<p>
  Ann, then Bob, 2 in all
</p>
<p>
  Cat
</p>
<p>
  {"0":"Bob","1":"Cat"}
</p>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  remove
</button>
<p>
  Bob, then Cat, 1 in all
</p>
<p />
<p>
  {"0":"Cat"}
</p>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@0 "Ann" => "Bob"
UPDATE: p:nth-of-type(1)::text@10 "Bob" => "Cat"
UPDATE: p:nth-of-type(1)::text@15 "2" => "1"
UPDATE: p:nth-of-type(2)::text "Cat" => ""
UPDATE: p:nth-of-type(3)::text "{\"0\":\"Bob\",\"1\":\"Cat\"}" => "{\"0\":\"Cat\"}"
```

# Render
```html
<button>
  1
</button>
<button>
  10
</button>
<button>
  20
</button>
<p>
  1 10 20
</p>
```

# Update
```js
document.querySelectorAll("button")[index].click();
```
```html
<button>
  2
</button>
<button>
  10
</button>
<button>
  20
</button>
<p>
  2 10 20
</p>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "1" => "2"
UPDATE: p::text@0 "1" => "2"
```

# Update
```js
document.querySelectorAll("button")[index].click();
```
```html
<button>
  2
</button>
<button>
  11
</button>
<button>
  20
</button>
<p>
  2 11 20
</p>
```
## Change
```
UPDATE: button:nth-of-type(2)::text "10" => "11"
UPDATE: p::text@2 "10" => "11"
```

# Update
```js
document.querySelectorAll("button")[index].click();
```
```html
<button>
  2
</button>
<button>
  11
</button>
<button>
  21
</button>
<p>
  2 11 21
</p>
```
## Change
```
UPDATE: button:nth-of-type(3)::text "20" => "21"
UPDATE: p::text@5 "20" => "21"
```

# Render
```html
<button>
  clear
</button>
<ul>
  <li>
    1
  </li>
  <li>
    2
  </li>
</ul>
<aside>
  unrelated
</aside>
```

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  clear
</button>
<ul />
<aside>
  unrelated
</aside>
```
## Change
```
REMOVE: ul > :is(li, li)
```

# Update
```js
assert.equal(d.querySelector("ul").childNodes.length, 0);
```

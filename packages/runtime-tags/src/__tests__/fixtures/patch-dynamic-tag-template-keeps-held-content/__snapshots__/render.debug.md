# Render `{"listed":"list 1","mapped":"map 1","key":"key 1","unique":"set 1","bare":"bare 1","got":"get 1","first":"first 1","second":"second 1"}`
```html
<button>
  toggle
</button>
```

# Update `{"listed":"list 2","mapped":"map 2","key":"key 2","unique":"set 2","bare":"bare 2","got":"get 2","first":"first 2","second":"second 2"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<b>
  list 2
</b>
<b>
  key 2
</b>
<b>
  map 2
</b>
<b>
  set 2
</b>
<b>
  bare 2
</b>
<b>
  get 2
</b>
<b>
  first 2
</b>
<b>
  second 2
</b>
```
## Change
```
INSERT: b:nth-of-type(1)
UPDATE: b:nth-of-type(1)::text " " => "list 2"
INSERT: b:nth-of-type(2), b:nth-of-type(3)
UPDATE: b:nth-of-type(2)::text " " => "key 2"
UPDATE: b:nth-of-type(3)::text " " => "map 2"
INSERT: b:nth-of-type(4)
UPDATE: b:nth-of-type(4)::text " " => "set 2"
INSERT: b:nth-of-type(5)
UPDATE: b:nth-of-type(5)::text " " => "bare 2"
INSERT: b:nth-of-type(6)
UPDATE: b:nth-of-type(6)::text " " => "get 2"
INSERT: b:nth-of-type(7)
UPDATE: b:nth-of-type(7)::text " " => "first 2"
INSERT: b:nth-of-type(8)
UPDATE: b:nth-of-type(8)::text " " => "second 2"
```

# Update `{"listed":"list 3","mapped":"map 3","key":"key 3","unique":"set 3","bare":"bare 3","got":"get 3","first":"first 3","second":"second 3"}`
```html
<button>
  toggle
</button>
<b>
  list 3
</b>
<b>
  key 3
</b>
<b>
  map 3
</b>
<b>
  set 3
</b>
<b>
  bare 3
</b>
<b>
  get 3
</b>
<b>
  first 3
</b>
<b>
  second 3
</b>
```
## Change
```
UPDATE: b:nth-of-type(1)::text "list 2" => "list 3"
UPDATE: b:nth-of-type(2)::text "key 2" => "key 3"
UPDATE: b:nth-of-type(3)::text "map 2" => "map 3"
UPDATE: b:nth-of-type(4)::text "set 2" => "set 3"
UPDATE: b:nth-of-type(5)::text "bare 2" => "bare 3"
UPDATE: b:nth-of-type(6)::text "get 2" => "get 3"
UPDATE: b:nth-of-type(7)::text "first 2" => "first 3"
UPDATE: b:nth-of-type(8)::text "second 2" => "second 3"
```

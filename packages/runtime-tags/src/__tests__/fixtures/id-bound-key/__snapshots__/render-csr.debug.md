# Render `{"keys":[0,"0","a b","a_b","💠","","1Sa2Da0","aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",-1,1.5],"show":false}`
```html
<label
  for="cM_0"
>
  0
</label>
<input
  id="cM_0"
/>
<p>
  0:0
</p>
<label
  for="cM_1"
>
  0
</label>
<input
  id="cM_1"
/>
<p>
  0:0
</p>
<label
  for="cM_2"
>
  a b
</label>
<input
  id="cM_2"
/>
<p>
  a b:0
</p>
<label
  for="cM_3"
>
  a_b
</label>
<input
  id="cM_3"
/>
<p>
  a_b:0
</p>
<label
  for="cM_4"
>
  💠
</label>
<input
  id="cM_4"
/>
<p>
  💠:0
</p>
<label
  for="cM_5"
/>
<input
  id="cM_5"
/>
<p>
  :0
</p>
<label
  for="cM_6"
>
  1Sa2Da0
</label>
<input
  id="cM_6"
/>
<p>
  1Sa2Da0:0
</p>
<label
  for="cM_7"
>
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
</label>
<input
  id="cM_7"
/>
<p>
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa:0
</p>
<label
  for="cM_8"
>
  -1
</label>
<input
  id="cM_8"
/>
<p>
  -1:0
</p>
<label
  for="cM_9"
>
  1.5
</label>
<input
  id="cM_9"
/>
<p>
  1.5:0
</p>
```

# Update `{"keys":[1.5,-1,"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa","1Sa2Da0","","💠","a_b","a b","0",0],"show":true}`
```html
<label
  for="cM_9"
>
  1.5
</label>
<input
  id="cM_9"
/>
<p>
  1.5:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_8"
>
  -1
</label>
<input
  id="cM_8"
/>
<p>
  -1:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_7"
>
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
</label>
<input
  id="cM_7"
/>
<p>
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_6"
>
  1Sa2Da0
</label>
<input
  id="cM_6"
/>
<p>
  1Sa2Da0:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_5"
/>
<input
  id="cM_5"
/>
<p>
  :0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_4"
>
  💠
</label>
<input
  id="cM_4"
/>
<p>
  💠:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_3"
>
  a_b
</label>
<input
  id="cM_3"
/>
<p>
  a_b:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_2"
>
  a b
</label>
<input
  id="cM_2"
/>
<p>
  a b:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_1"
>
  0
</label>
<input
  id="cM_1"
/>
<p>
  0:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_0"
>
  0
</label>
<input
  id="cM_0"
/>
<p>
  0:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
```
## Change
```
REMOVE: #cM_1
REMOVE: #cM_2
REMOVE: #cM_3
REMOVE: #cM_4
REMOVE: #cM_5
REMOVE: #cM_6
REMOVE: #cM_7
REMOVE: #cM_8
REMOVE: #cM_9
REMOVE: label
REMOVE: label
REMOVE: label
REMOVE: label
REMOVE: label
REMOVE: label
REMOVE: label
REMOVE: label
REMOVE: label
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
INSERT: label:nth-of-type(1), #cM_9, p:nth-of-type(1)
INSERT: span:nth-of-type(1), button:nth-of-type(1)
UPDATE: span:nth-of-type(1)::text@5 "" => "0"
INSERT: label:nth-of-type(2), #cM_8, p:nth-of-type(2)
INSERT: span:nth-of-type(2), button:nth-of-type(2)
UPDATE: span:nth-of-type(2)::text@5 "" => "0"
INSERT: label:nth-of-type(3), #cM_7, p:nth-of-type(3)
INSERT: span:nth-of-type(3), button:nth-of-type(3)
UPDATE: span:nth-of-type(3)::text@5 "" => "0"
INSERT: label:nth-of-type(4), #cM_6, p:nth-of-type(4)
INSERT: span:nth-of-type(4), button:nth-of-type(4)
UPDATE: span:nth-of-type(4)::text@5 "" => "0"
INSERT: label:nth-of-type(5), #cM_5, p:nth-of-type(5)
INSERT: span:nth-of-type(5), button:nth-of-type(5)
UPDATE: span:nth-of-type(5)::text@5 "" => "0"
INSERT: label:nth-of-type(6), #cM_4, p:nth-of-type(6)
INSERT: span:nth-of-type(6), button:nth-of-type(6)
UPDATE: span:nth-of-type(6)::text@5 "" => "0"
INSERT: label:nth-of-type(7), #cM_3, p:nth-of-type(7)
INSERT: span:nth-of-type(7), button:nth-of-type(7)
UPDATE: span:nth-of-type(7)::text@5 "" => "0"
INSERT: label:nth-of-type(8), #cM_2, p:nth-of-type(8)
INSERT: span:nth-of-type(8), button:nth-of-type(8)
UPDATE: span:nth-of-type(8)::text@5 "" => "0"
INSERT: label:nth-of-type(9), #cM_1, p:nth-of-type(9)
INSERT: span:nth-of-type(9), button:nth-of-type(9)
UPDATE: span:nth-of-type(9)::text@5 "" => "0"
INSERT: span:nth-of-type(10), button:nth-of-type(10)
UPDATE: span:nth-of-type(10)::text@5 "" => "0"
```

# Update
```js
const ids = new Set();
for (const input of document.querySelectorAll("input")) {
  assert(!ids.has(input.id));
  ids.add(input.id);
  assert.equal(input.labels?.length, 1);
  assert(/^[A-Za-z][A-Za-z0-9_-]*$/.test(input.id), input.id);
}
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<label
  for="cM_9"
>
  1.5
</label>
<input
  id="cM_9"
/>
<p>
  1.5:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_8"
>
  -1
</label>
<input
  id="cM_8"
/>
<p>
  -1:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_7"
>
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa
</label>
<input
  id="cM_7"
/>
<p>
  aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_6"
>
  1Sa2Da0
</label>
<input
  id="cM_6"
/>
<p>
  1Sa2Da0:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_5"
/>
<input
  id="cM_5"
/>
<p>
  :1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_4"
>
  💠
</label>
<input
  id="cM_4"
/>
<p>
  💠:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_3"
>
  a_b
</label>
<input
  id="cM_3"
/>
<p>
  a_b:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_2"
>
  a b
</label>
<input
  id="cM_2"
/>
<p>
  a b:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_1"
>
  0
</label>
<input
  id="cM_1"
/>
<p>
  0:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_0"
>
  0
</label>
<input
  id="cM_0"
/>
<p>
  0:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@4 "0" => "1"
UPDATE: p:nth-of-type(2)::text@3 "0" => "1"
UPDATE: p:nth-of-type(3)::text@37 "0" => "1"
UPDATE: p:nth-of-type(4)::text@8 "0" => "1"
UPDATE: p:nth-of-type(5)::text@1 "0" => "1"
UPDATE: p:nth-of-type(6)::text@3 "0" => "1"
UPDATE: p:nth-of-type(7)::text@4 "0" => "1"
UPDATE: p:nth-of-type(8)::text@4 "0" => "1"
UPDATE: p:nth-of-type(9)::text@2 "0" => "1"
UPDATE: p:nth-of-type(10)::text@2 "0" => "1"
```

# Update checkCounts

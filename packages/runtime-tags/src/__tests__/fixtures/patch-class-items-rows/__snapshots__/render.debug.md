# Render `{"rows":[{"id":1,"label":"a","selected":true},{"id":2,"label":"b","selected":false}]}`
```html
<ul>
  <li
    class="flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm selected"
  >
    a
  </li>
  <li
    class="flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm"
  >
    b
  </li>
</ul>
```

# Update `{"rows":[{"id":1,"label":"a","selected":false},{"id":2,"label":"b","selected":true},{"id":3,"label":"c","selected":true},{"id":4,"label":"d","selected":false}]}`
```html
<ul>
  <li
    class="flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm"
  >
    a
  </li>
  <li
    class="flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm selected"
  >
    b
  </li>
  <li
    class="flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm selected"
  >
    c
  </li>
  <li
    class="flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm"
  >
    d
  </li>
</ul>
```
## Change
```
UPDATE: ul > li:nth-of-type(1)[class] "flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm selected" => "flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm"
UPDATE: ul > li:nth-of-type(2)[class] "flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm" => "flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm selected"
INSERT: ul > li:nth-of-type(3)
UPDATE: ul > li:nth-of-type(3)[class] "flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm" => "flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm selected"
UPDATE: ul > li:nth-of-type(3)::text " " => "c"
INSERT: ul > li:nth-of-type(4)
UPDATE: ul > li:nth-of-type(4)::text " " => "d"
```

# Update `{"rows":[{"id":2,"label":"b","selected":false},{"id":4,"label":"d","selected":true}]}`
```html
<ul>
  <li
    class="flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm"
  >
    b
  </li>
  <li
    class="flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm selected"
  >
    d
  </li>
</ul>
```
## Change
```
REMOVE: ul > .flex.items-center.justify-between.gap-2.rounded-md.px-4.py-2.text-sm.selected
REMOVE: ul > li
UPDATE: ul > li:nth-of-type(1)[class] "flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm selected" => "flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm"
UPDATE: .flex.items-center.justify-between.gap-2.rounded-md.px-4.py-2.text-sm.selected[class] "flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm" => "flex items-center justify-between gap-2 rounded-md px-4 py-2 text-sm selected"
```

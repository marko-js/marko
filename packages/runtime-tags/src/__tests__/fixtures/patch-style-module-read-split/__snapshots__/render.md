# Render `{"color":"red","rows":[{"id":1,"label":"a","width":"10px"}]}`
```html
<div
  style="color:red;display:block"
/>
<ul>
  <li
    style="backgroundImage:url(\"/tile.svg?size=2&tone=light\");margin:4px;padding:4px;width:10px"
  >
    a
  </li>
</ul>
```

# Update `{"rows":[{"id":1,"label":"a","width":"20px"},{"id":2,"label":"b","width":"5px"}]}`
```html
<div
  style="display:block"
/>
<ul>
  <li
    style="backgroundImage:url(\"/tile.svg?size=2&tone=light\");margin:4px;padding:4px;width:20px"
  >
    a
  </li>
  <li
    style="backgroundImage:url(\"/tile.svg?size=2&tone=light\");margin:4px;padding:4px;width:5px"
  >
    b
  </li>
</ul>
```
## Change
```
UPDATE: div[style] "display:block;color:red" => "display: block;"
UPDATE: ul > li:nth-of-type(1)[style] "background-image:url(\"/tile.svg?size=2&tone=light\");padding:4px;margin:4px;width:10px" => "background-image: url(\"/tile.svg?size=2&tone=light\"); padding: 4px; margin: 4px; width: 20px;"
INSERT: ul > li:nth-of-type(2)
UPDATE: ul > li:nth-of-type(2)[style] "background-image:url(\"/tile.svg?size=2&tone=light\");padding:4px;margin:4px" => "background-image: url(\"/tile.svg?size=2&tone=light\"); padding: 4px; margin: 4px; width: 5px;"
UPDATE: ul > li:nth-of-type(2)::text " " => "b"
```

# Update `{"color":"blue","rows":[{"id":2,"label":"b"}]}`
```html
<div
  style="color:blue;display:block"
/>
<ul>
  <li
    style="backgroundImage:url(\"/tile.svg?size=2&tone=light\");margin:4px;padding:4px"
  >
    b
  </li>
</ul>
```
## Change
```
UPDATE: div[style] "display: block;" => "display: block; color: blue;"
REMOVE: ul > li
UPDATE: ul > li[style] "background-image: url(\"/tile.svg?size=2&tone=light\"); padding: 4px; margin: 4px; width: 5px;" => "background-image: url(\"/tile.svg?size=2&tone=light\"); padding: 4px; margin: 4px;"
```

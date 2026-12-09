# Render `{"color":"red","opacity":"0.5","rows":[{"label":"a","width":"10px"}]}`
```html
<div
  style="color:red;display:flex;opacity:0.5"
>
  x
</div>
<p
  style="fontWeight:bold;textAlign:left;width:10px"
>
  a
</p>
```

# Update `{"color":"blue","opacity":0,"rows":[{"label":"a"},{"label":"b","width":"50%"}]}`
```html
<div
  style="color:blue;display:flex;opacity:0"
>
  x
</div>
<p
  style="fontWeight:bold;textAlign:left"
>
  a
</p>
<p
  style="fontWeight:bold;textAlign:left;width:50%"
>
  b
</p>
```
## Change
```
UPDATE: div[style] "display: flex; color: blue; opacity: 0.5;" => "display: flex; color: blue; opacity: 0;"
UPDATE: div[style] "display:flex;color:red;opacity:0.5" => "display: flex; color: blue; opacity: 0;"
UPDATE: p:nth-of-type(1)[style] "font-weight:bold;text-align:left;width:10px" => "font-weight: bold; text-align: left;"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)[style] "font-weight:bold;text-align:left" => "font-weight: bold; text-align: left; width: 50%;"
UPDATE: p:nth-of-type(2)::text " " => "b"
```

# Update `{"opacity":false,"rows":[{"label":"a","width":"20px"}]}`
```html
<div
  style="display:flex"
>
  x
</div>
<p
  style="fontWeight:bold;textAlign:left;width:20px"
>
  a
</p>
```
## Change
```
REMOVE: p
UPDATE: div[style] "display: flex; color: blue; opacity: 0;" => "display: flex;"
UPDATE: div[style] "display: flex; opacity: 0;" => "display: flex;"
UPDATE: p[style] "font-weight: bold; text-align: left;" => "font-weight: bold; text-align: left; width: 20px;"
```

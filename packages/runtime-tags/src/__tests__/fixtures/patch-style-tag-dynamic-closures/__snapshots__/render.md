# Render `{"rows":[],"items":[],"selected":1,"show":false,"colors":[],"color":"red"}`

# Update `{"rows":[1],"items":[{"id":1}],"selected":1,"show":true,"colors":["red"],"color":"red"}`
```html
<div
  class="row"
/>
<div
  class="selected"
/>
<div
  class="box"
/>
<div
  class="content"
/>
<div
  class="item"
/>
```
## Change
```
INSERT: .cM_0, .row
UPDATE: .cM_0[class] null => "cM_0"
INSERT: .cM_0::text(".cM_0~*{--M_a1:red;}")
UPDATE: .cM_0::text ".cM_0~*{}" => ".cM_0~*{--M_a1:red;}"
INSERT: .cM_1, .selected
UPDATE: .cM_1[class] null => "cM_1"
INSERT: .cM_1::text(".cM_1~*{--M_a2:red;}")
UPDATE: .cM_1::text ".cM_1~*{}" => ".cM_1~*{--M_a2:red;}"
INSERT: .cM_2, .box
INSERT: .cM_3, .content
INSERT: .cM_4, .item
UPDATE: .cM_4[class] null => "cM_4"
INSERT: .cM_4::text(".cM_4~*{--M_a4:red;}")
UPDATE: .cM_4::text ".cM_4~*{}" => ".cM_4~*{--M_a4:red;}"
```

# Update `{"rows":[1],"items":[{"id":1}],"selected":2,"show":true,"colors":["blue"],"color":"blue"}`
```html
<div
  class="row"
/>
<div
  class="selected"
/>
<div
  class="box"
/>
<div
  class="content"
/>
<div
  class="item"
/>
```
## Change
```
UPDATE: .cM_0::text ".cM_0~*{--M_a1:red;}" => ".cM_0~*{--M_a1:blue;}"
UPDATE: .cM_1::text ".cM_1~*{--M_a2:red;}" => ".cM_1~*{--M_a2:blue;}"
UPDATE: .cM_2::text ".cM_2~*{--M_a0:red;}" => ".cM_2~*{--M_a0:blue;}"
UPDATE: .cM_3::text ".cM_3~*{--M_a3:red;}" => ".cM_3~*{--M_a3:blue;}"
UPDATE: .cM_4::text ".cM_4~*{--M_a4:red;}" => ".cM_4~*{--M_a4:blue;}"
```

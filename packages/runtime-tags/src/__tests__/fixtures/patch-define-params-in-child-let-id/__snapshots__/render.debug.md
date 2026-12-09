# Render `{"label":"a"}`
```html
<em
  title="a sM_-childScope0_0-uid"
>
  1
</em>
<section>
  <button>
    clear
  </button>
  <em
    title="a sM_-childScope1_1-text1_0-uid"
  >
    2
  </em>
</section>
```

# Update `{"label":"b"}`
```html
<em
  title="b sM_-childScope0_0-uid"
>
  1
</em>
<section>
  <button>
    clear
  </button>
  <em
    title="b sM_-childScope1_1-text1_0-uid"
  >
    2
  </em>
</section>
```
## Change
```
UPDATE: em[title] "a sM_-childScope0_0-uid" => "b sM_-childScope0_0-uid"
UPDATE: section > em[title] "a sM_-childScope1_1-text1_0-uid" => "b sM_-childScope1_1-text1_0-uid"
```

# Update
```js
document.querySelector("button").click();
```
```html
<em
  title="b sM_-childScope0_0-uid"
>
  1
</em>
<section>
  <button>
    clear
  </button>
</section>
```
## Change
```
REMOVE: section > em
```

# Update `{"label":"c"}`
```html
<em
  title="c sM_-childScope0_0-uid"
>
  1
</em>
<section>
  <button>
    clear
  </button>
</section>
```
## Change
```
UPDATE: em[title] "b sM_-childScope0_0-uid" => "c sM_-childScope0_0-uid"
```

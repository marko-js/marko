# Render `{"lang":"en","title":"Hello"}`
```html
<h1>
  Hello
</h1>
<button>
  0
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<h1>
  Hello
</h1>
<button>
  1
</button>
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update `{"lang":"fr","title":"Bonjour"}`
```html
<h1>
  Bonjour
</h1>
<button>
  1
</button>
```
## Change
```
UPDATE: #document > html[lang] "en" => "fr"
UPDATE: #document > html > head > title::text "Hello" => "Bonjour"
UPDATE: h1::text "Hello" => "Bonjour"
```

# Update htmlLang

# Update
```js
document.querySelector("button").click();
```
```html
<h1>
  Bonjour
</h1>
<button>
  2
</button>
```
## Change
```
UPDATE: button::text "1" => "2"
```

# Update `{"lang":"fr","title":"Salut"}`
```html
<h1>
  Salut
</h1>
<button>
  2
</button>
```
## Change
```
UPDATE: #document > html > head > title::text "Bonjour" => "Salut"
UPDATE: h1::text "Bonjour" => "Salut"
```

# Update htmlLang

# Update `{"lang":"en","title":"Hello"}`
```html
<h1>
  Hello
</h1>
<button>
  2
</button>
```
## Change
```
UPDATE: #document > html[lang] "fr" => "en"
UPDATE: #document > html > head > title::text "Salut" => "Hello"
UPDATE: h1::text "Salut" => "Hello"
```

# Update htmlLang

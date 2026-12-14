# Render `{"show":false,"label":"a","p":{}}`

# Update `{"show":true,"label":"b","p":{"value":"y"}}`
```html
<section>
  <button>
    clear
  </button>
  <section>
    <button>
      clear
    </button>
    <input
      id="cM_0"
    />
    <label
      for="cM_0"
    >
      yb
    </label>
    <input
      id="cM_1"
    />
    <label
      for="cM_1"
    >
      yb
    </label>
  </section>
  <section>
    <button>
      clear
    </button>
    <input
      id="cM_2"
    />
    <label
      for="cM_2"
    >
      yb
    </label>
    <input
      id="cM_3"
    />
    <label
      for="cM_3"
    >
      yb
    </label>
  </section>
</section>
```
## Change
```
INSERT: section
INSERT: #cM_0, section > section:nth-of-type(1) > label:nth-of-type(1)
UPDATE: section > section:nth-of-type(1) > label:nth-of-type(1)::text@0 "" => "y"
UPDATE: section > section:nth-of-type(1) > label:nth-of-type(1)::text@1 "" => "b"
INSERT: #cM_1, section > section:nth-of-type(1) > label:nth-of-type(2)
UPDATE: section > section:nth-of-type(1) > label:nth-of-type(2)::text@0 "" => "y"
UPDATE: section > section:nth-of-type(1) > label:nth-of-type(2)::text@1 "" => "b"
INSERT: #cM_2, section > section:nth-of-type(2) > label:nth-of-type(1)
UPDATE: section > section:nth-of-type(2) > label:nth-of-type(1)::text@0 "" => "y"
UPDATE: section > section:nth-of-type(2) > label:nth-of-type(1)::text@1 "" => "b"
INSERT: #cM_3, section > section:nth-of-type(2) > label:nth-of-type(2)
UPDATE: section > section:nth-of-type(2) > label:nth-of-type(2)::text@0 "" => "y"
UPDATE: section > section:nth-of-type(2) > label:nth-of-type(2)::text@1 "" => "b"
```

# Update check

# Update `{"show":true,"label":"c","p":{"value":"z"}}`
```html
<section>
  <button>
    clear
  </button>
  <section>
    <button>
      clear
    </button>
    <input
      id="cM_0"
    />
    <label
      for="cM_0"
    >
      zc
    </label>
    <input
      id="cM_1"
    />
    <label
      for="cM_1"
    >
      zc
    </label>
  </section>
  <section>
    <button>
      clear
    </button>
    <input
      id="cM_2"
    />
    <label
      for="cM_2"
    >
      zc
    </label>
    <input
      id="cM_3"
    />
    <label
      for="cM_3"
    >
      zc
    </label>
  </section>
</section>
```
## Change
```
REMOVE: section > section:nth-of-type(1) > #cM_0
REMOVE: section > section:nth-of-type(1) > #cM_1
REMOVE: section > section:nth-of-type(1) > label
REMOVE: section > section:nth-of-type(1) > label
INSERT: #cM_0, section > section:nth-of-type(1) > label:nth-of-type(1)
INSERT: #cM_1, section > section:nth-of-type(1) > label:nth-of-type(2)
REMOVE: section > section:nth-of-type(2) > #cM_2
REMOVE: section > section:nth-of-type(2) > #cM_3
REMOVE: section > section:nth-of-type(2) > label
REMOVE: section > section:nth-of-type(2) > label
INSERT: #cM_2, section > section:nth-of-type(2) > label:nth-of-type(1)
INSERT: #cM_3, section > section:nth-of-type(2) > label:nth-of-type(2)
```

# Update check

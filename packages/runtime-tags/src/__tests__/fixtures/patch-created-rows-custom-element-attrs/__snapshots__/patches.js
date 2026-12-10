// PATCH
`a0; ;<x-row></x-row>`
{
  la: ["a", {
    aa$label: "A",
    "aa$data-id": "a"
  }, "a0"]
}
;BAE

// PATCH holding BAE
{
  la: ["b", {
    aa$label: "B",
    "aa$data-id": "b"
  }, "a", {
    aa$label: "A",
    "aa$data-id": "a"
  }, "a0"]
}

// PATCH holding BAE
{
  la: ["a", {
    aa$label: "A",
    "aa$data-id": "a"
  }, "c", {
    aa$label: "C",
    "aa$data-id": "c"
  }, "a0"]
}

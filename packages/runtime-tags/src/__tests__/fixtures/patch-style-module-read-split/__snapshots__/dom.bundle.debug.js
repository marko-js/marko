// theme.ts
const base = "display:block";
const card = {
	"background-image": "url(\"/tile.svg?size=2&tone=light\")",
	padding: "4px"
};

// template.marko
const $template = /*@__PURE__*/ (() => `<div style="${_attr_style_text(base)}"></div><ul></ul>`)();
const $walks = " b b";
const $setup = ($_) => {};
const $for_content__$params = ($scope, row) => {
	_attr_style_item($scope["#li/0"], "width", row?.width);
	_text($scope["#text/1"], row?.label);
};
const $input_color = ($scope, input_color) => _attr_style_item($scope["#div/0"], "color", input_color);
const $for = /*@__PURE__*/ _for_of("#ul/1", /*@__PURE__*/ (() => `<li style="${_attr_style_text(card)};margin:4px"> </li>`)(), " D ", 0, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows, "id"]);
const $input = ($scope, input) => {
	$input_color($scope, input.color);
	$input_rows($scope, input.rows);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

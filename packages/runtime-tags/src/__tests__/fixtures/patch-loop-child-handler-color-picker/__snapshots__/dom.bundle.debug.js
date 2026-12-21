// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
}
const $input_colors = ($scope, input_colors) => $input_colors$1($scope["#childScope/0"], input_colors);
const $input = ($scope, input) => $input_colors($scope, input.colors);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// default-colors.ts
const defaultColors = [
	"#1ABC9C",
	"#2ECC71",
	"#3498DB",
	"#9B59B6",
	"#34495E",
	"#16A085",
	"#27AE60",
	"#2980B9",
	"#8E44AD",
	"#2C3E50"
];

// tags/color-picker-header/index.marko
const $template$3 = "<div class=color-picker-header><p> </p></div>";
const $walks$3 = " E m";
const $setup$3 = ($_) => {};
const $input_color$1 = ($scope, input_color) => {
	_attr_style_item($scope["#div/0"], "background-color", input_color);
	_text($scope["#text/1"], input_color);
};
const $input$3 = ($scope, input) => $input_color$1($scope, input.color);
var color_picker_header_default = /*@__PURE__*/ _template("__tests__/tags/color-picker-header/index.marko", $template$3, $walks$3, 0, $input$3);

// tags/color-picker-selection/index.marko
const $template$2 = "<button type=button class=color-picker-selection></button>";
const $walks$2 = " b";
const $setup$2 = ($_) => {};
const $input_color = ($scope, input_color) => {
	_attr($scope["#button/0"], "aria-label", input_color);
	_attr_style_item($scope["#button/0"], "background-color", input_color);
};
const $input_onSelect__script = _script_patch(_filled_id("__tests__/tags/color-picker-selection/index.marko/effect/input_onSelect#0 input_onSelect"), ($scope) => _on($scope["#button/0"], "click", $scope.input_onSelect));
const $input_onSelect = /*@__PURE__*/ _const("input_onSelect", $input_onSelect__script);
const $input$2 = ($scope, input) => {
	$input_color($scope, input.color);
	$input_onSelect($scope, input.onSelect);
};
var color_picker_selection_default = /*@__PURE__*/ _template("__tests__/tags/color-picker-selection/index.marko", $template$2, " b", 0, $input$2);

// tags/color-picker-footer/index.marko
const $template$1 = "<div class=color-picker-footer><div class=color-picker-selection-container><!><input aria-label=\"Hex value\" placeholder=\"Hex value\"></div></div>";
const $walks$1 = "E%b m";
function isHexColor(value) {
	return /^#[0-9a-f]{6}$/i.test(value);
}
const $for_content__color = /*@__PURE__*/ _const("color", ($scope) => $input_color($scope["#childScope/0"], $scope.color));
const $for_content__setup = ($scope) => $input_onSelect($scope["#childScope/0"], $onSelect($scope));
const $for_content__$params = $for_content__color;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $for_content__setup, $for_content__$params);
const $input_colors$1 = ($scope, input_colors) => $for($scope, [input_colors]);
const $setup__script = _script("__tests__/tags/color-picker-footer/index.marko/effect#1", ($scope) => _on($scope["#input/1"], "input", function() {
	const { value } = _debug_el_read($scope["#input/1"]);
	const hex = value.startsWith("#") ? value : `#${value}`;
	if (isHexColor(hex)) {
		$scope.input_colorChange(hex);
	}
}));
const $setup$1 = $setup__script;
const $input$1 = ($scope, input) => {
	$input_colors$1($scope, input.colors);
	$input_colorChange($scope, input.colorChange);
};
const $input_colorChange = /*@__PURE__*/ _const("input_colorChange");
const $onSelect = ($scope) => function() {
	$scope._.input_colorChange($scope.color);
};
_resumed["__tests__/tags/color-picker-footer/index.marko/fn/$onSelect#0"] = $onSelect;
var color_picker_footer_default = /*@__PURE__*/ _template("__tests__/tags/color-picker-footer/index.marko", $template$1, $walks$1, $setup$1, $input$1);

// tags/color-picker/index.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<div class=color-picker>${_w0}${_w1}</div>`)($template$3, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D/${_w0}&/${_w1}&l`)($walks$3, $walks$1);
const $colors = ($scope, colors) => {
	$input_colors$1($scope["#childScope/1"], colors);
	$selectedColor($scope, colors?.[0]);
};
const $selectedColor = /*@__PURE__*/ _fill("__tests__/tags/color-picker/index.marko/fill/selectedColor#1", /*@__PURE__*/ _fill_let("selectedColor/7", ($scope) => $input_color$1($scope["#childScope/0"], $scope.selectedColor)));
const $input_colors = ($scope, input_colors) => $colors($scope, input_colors || defaultColors);
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$input_colorChange($scope["#childScope/1"], $colorChange($scope));
}
const $input = ($scope, input) => $input_colors($scope, input.colors);
const $colorChange = ($scope) => (_new_selectedColor) => $selectedColor($scope, _new_selectedColor);
_resumed["__tests__/tags/color-picker/index.marko/fn/$colorChange#0"] = $colorChange;
var color_picker_default = /*@__PURE__*/ _template("__tests__/tags/color-picker/index.marko", $template, $walks, $setup, $input);

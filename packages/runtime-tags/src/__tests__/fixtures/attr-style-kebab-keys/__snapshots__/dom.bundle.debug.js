// tags/swatch.marko
const $template$1 = "<span></span>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input_style_backgroundColor = ($scope, input_style_backgroundColor) => _attr_style_item($scope["#span/0"], "background-color", input_style_backgroundColor);
const $input$1 = ($scope, input) => $input_style($scope, input.style);
const $input_style = ($scope, input_style) => $input_style_backgroundColor($scope, input_style?.backgroundColor);
var swatch_default = /*@__PURE__*/ _template("__tests__/tags/swatch.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<div></div><div></div><div style="background-color: red"></div>${_w0}<div></div>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b c/${_w0}& b`)(" b");
const $setup = ($_) => {};
const colorName = "color";
const $input_color__OR__input_brand = /*@__PURE__*/ _or(8, ($scope) => _attr_style_items($scope["#div/0"], {
	"background-color": $scope.input_color,
	"--brandColor": $scope.input_brand,
	color: $scope.input_color
}));
const $input_color = /*@__PURE__*/ _const("input_color", ($scope) => {
	_attr_style($scope["#div/1"], { [colorName]: $scope.input_color });
	$input_style($scope["#childScope/2"], { backgroundColor: $scope.input_color });
	$input_color__OR__input_brand($scope);
});
const $input_brand = /*@__PURE__*/ _const("input_brand", ($scope) => {
	_attr_class_item($scope["#div/3"], "isActive", $scope.input_brand);
	$input_color__OR__input_brand($scope);
});
const $input = ($scope, input) => {
	$input_color($scope, input.color);
	$input_brand($scope, input.brand);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

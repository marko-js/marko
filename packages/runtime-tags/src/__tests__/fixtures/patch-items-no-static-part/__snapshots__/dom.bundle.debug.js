// template.marko
const $template = "<span>x</span><p>y</p>";
const $walks = " b b";
const $setup = ($_) => {};
const $input_on = ($scope, input_on) => _attr_class_item($scope["#span/0"], "on", input_on);
const $input_color = ($scope, input_color) => _attr_style_item($scope["#p/1"], "color", input_color);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_color($scope, input.color);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

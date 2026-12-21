// template.marko
const $template = "<div style=display:flex>x</div><!><!>";
const $walks = " b%c";
const $setup = ($_) => {};
const $for_content__$params = ($scope, row) => {
	_attr_style_item($scope["#p/0"], "width", row?.width);
	_text($scope["#text/1"], row?.label);
};
const $input_color__OR__input_opacity = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_color+input_opacity#0", 6, ($scope) => _attr_style_items($scope["#div/0"], {
	color: $scope.input_color,
	opacity: $scope.input_opacity
}));
const $input_color = /*@__PURE__*/ _const("input_color", $input_color__OR__input_opacity);
const $input_opacity = /*@__PURE__*/ _const("input_opacity", $input_color__OR__input_opacity);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<p style=font-weight:bold;text-align:left> </p>", " D ", 0, $for_content__$params);
const $input_rows = ($scope, input_rows) => $for($scope, [input_rows]);
const $input = ($scope, input) => {
	$input_color($scope, input.color);
	$input_opacity($scope, input.opacity);
	$input_rows($scope, input.rows);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

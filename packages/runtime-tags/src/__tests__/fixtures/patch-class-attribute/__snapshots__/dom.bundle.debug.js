// template.marko
const $template = "<div><p>content</p><span>badge</span></div>";
const $walks = " D b l";
const $setup = ($_) => {};
const $input_theme = ($scope, input_theme) => _attr_class($scope["#div/0"], input_theme);
const $input_accent = ($scope, input_accent) => {
	_attr_style($scope["#p/1"], input_accent);
	_attr_style($scope["#span/2"], [input_accent, { margin: 0 }]);
};
const $input_on__OR__input_size = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+input_size#0", 9, ($scope) => _attr_class($scope["#span/2"], [{
	base: true,
	compact: $scope.input_on
}, $scope.input_size]));
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__input_size);
const $input_size = /*@__PURE__*/ _const("input_size", $input_on__OR__input_size);
const $input = ($scope, input) => {
	$input_theme($scope, input.theme);
	$input_accent($scope, input.accent);
	$input_on($scope, input.on);
	$input_size($scope, input.size);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, 0, $input);

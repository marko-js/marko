// template.marko
const $template = "<button class=\"btn px-4 py-2\">menu</button>";
const $walks = " b";
const $input_active__OR__open = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_active+open#2", 5, ($scope) => _attr_class_items($scope["#button/0"], {
	open: $scope.open,
	active: $scope.input_active
}));
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/4", $input_active__OR__open));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input_active = /*@__PURE__*/ _const("input_active", $input_active__OR__open);
const $input = ($scope, input) => $input_active($scope, input.active);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup, $input);

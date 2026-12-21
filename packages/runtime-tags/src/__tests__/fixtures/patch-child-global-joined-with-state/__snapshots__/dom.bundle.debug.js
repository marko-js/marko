// tags/detail.marko
const $template$1 = "<p> </p>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_active__OR__input_name = /*@__PURE__*/ _or_setup("__tests__/tags/detail.marko/setup/input_active+input_name#0", 5, ($scope) => _text($scope["#text/0"], $scope.input_active ? $scope.input_name + "!" : $scope.input_name));
const $input_active = /*@__PURE__*/ _const("input_active", $input_active__OR__input_name);
const $input_name = /*@__PURE__*/ _const("input_name", $input_active__OR__input_name);
const $input = ($scope, input) => {
	$input_active($scope, input.active);
	$input_name($scope, input.name);
};
var detail_default = /*@__PURE__*/ _template("__tests__/tags/detail.marko", $template$1, "D l", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&`)("D l");
const $active = /*@__PURE__*/ _fill("__tests__/template.marko/fill/active#2", /*@__PURE__*/ _fill_let("active/2", ($scope) => $input_active($scope["#childScope/1"], $scope.active)));
const $setup__$global_user = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_user#1", ($scope) => $input_name($scope["#childScope/1"], $scope.$global.user), "user");
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$active($scope, !$scope.active);
}));
function $setup($scope) {
	$active($scope, false);
	$setup__$global_user($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

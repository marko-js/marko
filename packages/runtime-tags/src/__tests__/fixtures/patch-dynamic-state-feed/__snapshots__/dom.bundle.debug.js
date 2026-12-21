// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_on__OR__active = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_on+active#2", 6, ($scope) => $dynamicTag($scope, $scope.input_on ? card_a_default : null, ($_) => ({ label: $scope.active })));
const $active = /*@__PURE__*/ _fill("__tests__/template.marko/fill/active#1", /*@__PURE__*/ _fill_let("active/5", $input_on__OR__active));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$active($scope, !$scope.active);
}));
function $setup($scope) {
	$active($scope, false);
	$setup__script($scope);
}
const $input_on = /*@__PURE__*/ _const("input_on", $input_on__OR__active);
const $input = ($scope, input) => $input_on($scope, input.on);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

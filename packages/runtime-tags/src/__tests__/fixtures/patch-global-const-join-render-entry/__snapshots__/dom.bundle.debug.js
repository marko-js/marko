// template.marko
const $template = "<button>t</button><p> </p>";
const $walks = " bD l";
const $input_label__OR__x = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+x#3", 8, ($scope) => _text($scope["#text/1"], $scope.x + $scope.input_label));
const $x = /*@__PURE__*/ _const("x", $input_label__OR__x);
const $n__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#1", /*@__PURE__*/ _global_or(6, ($scope) => $x($scope, _debug_global_read($scope.$global, "brand") + $scope.n)), "brand");
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#2", /*@__PURE__*/ _fill_let("n/5", $n__$global_brand));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script($scope);
}
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__OR__x);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

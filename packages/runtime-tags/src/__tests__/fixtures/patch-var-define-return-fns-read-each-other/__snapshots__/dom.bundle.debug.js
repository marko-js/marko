// template.marko
const $template = "<button> </button>";
const $walks = "0&0& D l";
const $A_content__calc = /*@__PURE__*/ _const("calc", ($scope) => _return($scope, $scope.calc));
const $A_content__$params = ($scope, $params2) => $A_content__$temp($scope, $params2[0]);
const $A_content__$temp = ($scope, $temp) => $A_content__calc($scope, $temp.calc);
const $b_getter = _hoist_resume("__tests__/template.marko/getter/b#0", "b");
const $a = /*@__PURE__*/ _const("a", ($scope) => $A_content__calc($scope["#childScope/2"], $calc2($scope)));
const $setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/4"], "click", function() {
	console.log($scope.a(), $scope.b());
}));
function $setup($scope) {
	$A_content__calc($scope["#childScope/0"], $calc($scope));
	_var($scope, "#childScope/0", $a);
	_var($scope, "#childScope/2", $b);
	$setup__script($scope);
}
const $b = /*@__PURE__*/ _const("b", ($scope) => _debug_assert_hoist($scope.b));
const $input_label = ($scope, input_label) => _text($scope["#text/5"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
const $calc2 = ($scope) => function() {
	return typeof $scope.a;
};
const $calc = ($scope) => function() {
	return typeof $b_getter($scope);
};
_resumed["__tests__/template.marko/fn/$calc2#2"] = $calc2;
_resumed["__tests__/template.marko/fn/$calc#1"] = $calc;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

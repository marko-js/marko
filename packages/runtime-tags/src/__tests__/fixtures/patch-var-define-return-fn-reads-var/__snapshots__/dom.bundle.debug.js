// template.marko
const $template = "<button> </button>";
const $walks = "0& D l";
const $A_content__calc = /*@__PURE__*/ _const("calc", ($scope) => _return($scope, $scope.calc));
const $A_content__$params = ($scope, $params2) => $A_content__$temp($scope, $params2[0]);
const $A_content__$temp = ($scope, $temp) => $A_content__calc($scope, $temp.calc);
const $s = /*@__PURE__*/ _fill("__tests__/template.marko/fill/s#4", /*@__PURE__*/ _fill_let("s/7", ($scope) => $A_content__calc($scope["#childScope/0"], $calc($scope))));
const $setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _on($scope["#button/2"], "click", function() {
	$s($scope, +$scope.s + 1);
	console.log($scope.v());
}));
function $setup($scope) {
	_var($scope, "#childScope/0", $v);
	$s($scope, 0);
	$setup__script($scope);
}
const $v = _var_resume("__tests__/template.marko/var/v#1", /*@__PURE__*/ _const("v"));
const $input_label = ($scope, input_label) => _text($scope["#text/3"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
const $calc = ($scope) => function() {
	return $scope.s + typeof $scope.v;
};
_resumed["__tests__/template.marko/fn/$calc#0"] = $calc;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

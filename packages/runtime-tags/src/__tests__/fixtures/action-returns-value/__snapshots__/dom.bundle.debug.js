// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $result = /*@__PURE__*/ _let("result/2", ($scope) => _text($scope["#text/1"], $scope.result));
const $pattern3 = _action_resume(/*@__PURE__*/ _let("$pattern/4", ($scope) => $double($scope, $scope.$pattern[0])), ($scope) => $scope.$doubleFn, 0, "__tests__/template.marko_0_$pattern#4/action");
const $doubleFn3 = /*@__PURE__*/ _const("$doubleFn", ($scope) => $pattern3($scope, $scope.$doubleFn));
const $pattern4 = _action_resume(/*@__PURE__*/ _let("$pattern2/6", ($scope) => $busy($scope, $scope.$pattern2[0])), 0, 0, "__tests__/template.marko_0_$pattern2#6/action");
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$result($scope, $scope.double(4) + ($scope.busy() ?? 1));
}));
function $setup($scope) {
	$result($scope, 0);
	$doubleFn3($scope, $doubleFn2);
	$pattern4($scope);
	$setup__script($scope);
}
const $double = /*@__PURE__*/ _const("double");
const $busy = /*@__PURE__*/ _const("busy");
function $doubleFn2(x) {
	return x * 2;
}
_resumed["__tests__/template.marko_0/doubleFn2"] = $doubleFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

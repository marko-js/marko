// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $result = /*@__PURE__*/ _let("result/2", ($scope) => _text($scope["#text/1"], $scope.result));
const $double = _action_resume(/*@__PURE__*/ _let("double/4", ($scope) => {}), "double/4", ($scope) => $scope.$doubleFn, 0, "__tests__/template.marko_0_double#4/action");
const $doubleFn3 = /*@__PURE__*/ _const("$doubleFn", ($scope) => $double($scope, $scope.$doubleFn));
const $busy = _action_resume(/*@__PURE__*/ _let("busy/5", ($scope) => {}), "busy/5", 0, 0, "__tests__/template.marko_0_busy#5/action");
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$result($scope, $scope.double(4) + ($scope.busy() ?? 1));
}));
function $setup($scope) {
	$result($scope, 0);
	$doubleFn3($scope, $doubleFn2);
	$busy($scope);
	$setup__script($scope);
}
function $doubleFn2(x) {
	return x * 2;
}
_resumed["__tests__/template.marko_0/doubleFn2"] = $doubleFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

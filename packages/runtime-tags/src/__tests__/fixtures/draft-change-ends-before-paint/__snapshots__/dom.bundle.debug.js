// template.marko
const $template = "<button class=act> </button><button class=bump>bump</button>";
const $walks = " D l b";
const $d = /*@__PURE__*/ _draft("d/4", ($scope) => _text($scope["#text/1"], $scope.d));
const $n = /*@__PURE__*/ _let("n/3", ($scope) => $d($scope, $scope.n));
const $act__script = _script("__tests__/template.marko_0_act#7", ($scope) => _on($scope["#button/0"], "click", $scope.act));
const $act = _action_resume(/*@__PURE__*/ _let("act/7", $act__script), "act/7", ($scope) => $scope.$actFn, 0, "__tests__/template.marko_0_act#7/action");
const $actFn3 = /*@__PURE__*/ _const("$actFn", ($scope) => $act($scope, $scope.$actFn));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 1);
	$actFn3($scope, $actFn2($scope));
	$setup__script($scope);
}
const $actFn2 = ($scope) => function() {
	$d($scope, 5);
};
_resumed["__tests__/template.marko_0/actFn2"] = $actFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

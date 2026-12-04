// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $d = /*@__PURE__*/ _draft("d/3", ($scope) => _text($scope["#text/1"], $scope.d));
const $n = /*@__PURE__*/ _let("n/2", ($scope) => $d($scope, $scope.n));
const $act__script = _script("__tests__/template.marko_0_act#6", ($scope) => _on($scope["#button/0"], "click", $scope.act));
const $act = _action_resume(/*@__PURE__*/ _let("act/6", $act__script), "act/6", ($scope) => $scope.$actFn, 0, "__tests__/template.marko_0_act#6/action");
const $actFn3 = /*@__PURE__*/ _const("$actFn", ($scope) => $act($scope, $scope.$actFn));
function $setup($scope) {
	$n($scope, 1);
	$actFn3($scope, $actFn2($scope));
}
const $actFn2 = ($scope) => function() {
	$d($scope, 5);
};
_resumed["__tests__/template.marko_0/actFn2"] = $actFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

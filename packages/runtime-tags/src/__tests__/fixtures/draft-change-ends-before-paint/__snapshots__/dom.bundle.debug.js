// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $d = /*@__PURE__*/ _draft("d/3", ($scope) => _text($scope["#text/1"], $scope.d));
const $n = /*@__PURE__*/ _let("n/2", ($scope) => $d($scope, $scope.n));
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/6", ($scope) => $act($scope, $scope.$pattern[0])), ($scope) => $scope.$actFn, 0, "__tests__/template.marko_0_$pattern#6/action");
const $actFn3 = /*@__PURE__*/ _const("$actFn", ($scope) => $pattern2($scope, $scope.$actFn));
function $setup($scope) {
	$n($scope, 1);
	$actFn3($scope, $actFn2($scope));
}
const $act__script = _script("__tests__/template.marko_0_act#7", ($scope) => _on($scope["#button/0"], "click", $scope.act));
const $act = /*@__PURE__*/ _const("act", $act__script);
const $actFn2 = ($scope) => function() {
	$d($scope, 5);
};
_resumed["__tests__/template.marko_0/actFn2"] = $actFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

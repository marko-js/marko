// template.marko
const $template = "<p><!> <!></p><button>act</button><button>source</button>";
const $walks = "D%c%l b b";
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/9", ($scope) => $act($scope, $scope.$pattern[0])), "__tests__/template.marko_0_$pattern#9/action", ($scope) => $scope.$actFn);
const $actFn3 = /*@__PURE__*/ _const("$actFn", ($scope) => $pattern2($scope, $scope.$actFn));
const $d = /*@__PURE__*/ _draft("d/5", ($scope) => {
	_text($scope["#text/0"], $scope.d);
	$actFn3($scope, $actFn2($scope));
});
const $n = /*@__PURE__*/ _let("n/4", ($scope) => $d($scope, $scope.n));
const $seen = /*@__PURE__*/ _let("seen/7", ($scope) => _text($scope["#text/1"], $scope.seen));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/3"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 1);
	$seen($scope, 0);
	$setup__script($scope);
}
const $act__script = _script("__tests__/template.marko_0_act#10", ($scope) => _on($scope["#button/2"], "click", $scope.act));
const $act = /*@__PURE__*/ _const("act", $act__script);
const $actFn2 = ($scope) => function() {
	$d($scope, 5);
	$d($scope, 6);
	$seen($scope, $scope.d);
	return new Promise((resolve) => globalThis.settle = resolve);
};
_resumed["__tests__/template.marko_0/actFn2"] = $actFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

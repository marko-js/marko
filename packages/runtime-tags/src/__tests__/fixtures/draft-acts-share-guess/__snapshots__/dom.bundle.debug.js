// template.marko
const $template = "<p> </p><a href=/next>navigate</a><button>stay</button>";
const $walks = "D l b b";
const $d = /*@__PURE__*/ _draft("d/3", ($scope) => _text($scope["#text/0"], $scope.d));
const $navigate__script = _script("__tests__/template.marko_0_navigate#6", ($scope) => _on($scope["#a/1"], "click", $scope.navigate));
const $navigate = _action_resume(/*@__PURE__*/ _let("navigate/6", $navigate__script), "navigate/6", ($scope) => $scope.$navigateFn, 0, "__tests__/template.marko_0_navigate#6/action");
const $navigateFn3 = /*@__PURE__*/ _const("$navigateFn", ($scope) => $navigate($scope, $scope.$navigateFn));
const $stay__script = _script("__tests__/template.marko_0_stay#8", ($scope) => _on($scope["#button/2"], "click", $scope.stay));
const $stay = _action_resume(/*@__PURE__*/ _let("stay/8", $stay__script), "stay/8", ($scope) => $scope.$stayFn, 0, "__tests__/template.marko_0_stay#8/action");
const $stayFn3 = /*@__PURE__*/ _const("$stayFn", ($scope) => $stay($scope, $scope.$stayFn));
function $setup($scope) {
	$d($scope, "source");
	$navigateFn3($scope, $navigateFn2($scope));
	$stayFn3($scope, $stayFn2($scope));
}
const $navigateFn2 = ($scope) => function() {
	$d($scope, "navigating");
};
const $stayFn2 = ($scope) => function() {
	$d($scope, "staying");
};
_resumed["__tests__/template.marko_0/navigateFn2"] = $navigateFn2;
_resumed["__tests__/template.marko_0/stayFn2"] = $stayFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

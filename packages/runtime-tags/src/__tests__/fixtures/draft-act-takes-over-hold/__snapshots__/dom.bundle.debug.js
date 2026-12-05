// template.marko
const $template = "<p> </p><a href=/next>navigate</a><button>stay</button>";
const $walks = "D l b b";
const $d = /*@__PURE__*/ _draft("d/3", ($scope) => _text($scope["#text/0"], $scope.d));
const $pattern3 = _action_resume(/*@__PURE__*/ _let("$pattern/6", ($scope) => $navigate($scope, $scope.$pattern[0])), ($scope) => $scope.$navigateFn, 0, "__tests__/template.marko_0_$pattern#6/action");
const $navigateFn3 = /*@__PURE__*/ _const("$navigateFn", ($scope) => $pattern3($scope, $scope.$navigateFn));
const $pattern4 = _action_resume(/*@__PURE__*/ _let("$pattern2/9", ($scope) => $stay($scope, $scope.$pattern2[0])), ($scope) => $scope.$stayFn, 0, "__tests__/template.marko_0_$pattern2#9/action");
const $stayFn3 = /*@__PURE__*/ _const("$stayFn", ($scope) => $pattern4($scope, $scope.$stayFn));
function $setup($scope) {
	$d($scope, "source");
	$navigateFn3($scope, $navigateFn2($scope));
	$stayFn3($scope, $stayFn2($scope));
}
const $navigate__script = _script("__tests__/template.marko_0_navigate#7", ($scope) => _on($scope["#a/1"], "click", $scope.navigate));
const $navigate = /*@__PURE__*/ _const("navigate", $navigate__script);
const $stay__script = _script("__tests__/template.marko_0_stay#10", ($scope) => _on($scope["#button/2"], "click", $scope.stay));
const $stay = /*@__PURE__*/ _const("stay", $stay__script);
const $navigateFn2 = ($scope) => function() {
	$d($scope, "navigating");
};
const $stayFn2 = ($scope) => function() {
	$d($scope, "staying");
};
_resumed["__tests__/template.marko_0/navigateFn2"] = $navigateFn2;
_resumed["__tests__/template.marko_0/stayFn2"] = $stayFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

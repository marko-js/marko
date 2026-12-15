// template.marko
const $template = "<p> </p><button>wait</button><button>stay</button>";
const $walks = "D l b b";
const $d = /*@__PURE__*/ _draft("d/3", ($scope) => _text($scope["#text/0"], $scope.d));
const $pattern3 = _action_resume(/*@__PURE__*/ _let("$pattern/6", ($scope) => $wait($scope, $scope.$pattern[0])), "__tests__/template.marko_0_$pattern#6/action", ($scope) => $scope.$waitFn);
const $waitFn3 = /*@__PURE__*/ _const("$waitFn", ($scope) => $pattern3($scope, $scope.$waitFn));
const $pattern4 = _action_resume(/*@__PURE__*/ _let("$pattern2/9", ($scope) => $stay($scope, $scope.$pattern2[0])), "__tests__/template.marko_0_$pattern2#9/action", ($scope) => $scope.$stayFn);
const $stayFn3 = /*@__PURE__*/ _const("$stayFn", ($scope) => $pattern4($scope, $scope.$stayFn));
function $setup($scope) {
	$d($scope, "source");
	$waitFn3($scope, $waitFn2($scope));
	$stayFn3($scope, $stayFn2($scope));
}
const $wait__script = _script("__tests__/template.marko_0_wait#7", ($scope) => _on($scope["#button/1"], "click", $scope.wait));
const $wait = /*@__PURE__*/ _const("wait", $wait__script);
const $stay__script = _script("__tests__/template.marko_0_stay#10", ($scope) => _on($scope["#button/2"], "click", $scope.stay));
const $stay = /*@__PURE__*/ _const("stay", $stay__script);
const $waitFn2 = ($scope) => function() {
	$d($scope, "waiting");
	return new Promise((resolve) => globalThis.settle = resolve);
};
const $stayFn2 = ($scope) => function() {
	$d($scope, "staying");
};
_resumed["__tests__/template.marko_0/waitFn2"] = $waitFn2;
_resumed["__tests__/template.marko_0/stayFn2"] = $stayFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// template.marko
const $template = "<a href=/next> </a>";
const $walks = " D l";
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/4", ($scope) => {
	$go($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), "__tests__/template.marko_0_$pattern#4/action", ($scope) => $scope.$goFn, 1);
const $goFn3 = /*@__PURE__*/ _const("$goFn", ($scope) => $pattern2($scope, $scope.$goFn));
const $calls = /*@__PURE__*/ _let("calls/2", ($scope) => {
	_text($scope["#text/1"], $scope.calls);
	$goFn3($scope, $goFn2($scope));
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#a/0"], "click", function() {
	console.log($scope.pending);
	if (!$scope.pending) $scope.go();
}));
function $setup($scope) {
	$calls($scope, 0);
	$setup__script($scope);
}
const $go = /*@__PURE__*/ _const("go");
const $pending = /*@__PURE__*/ _const("pending");
const $goFn2 = ($scope) => function() {
	$calls($scope, +$scope.calls + 1);
	return new Promise(() => {});
};
_resumed["__tests__/template.marko_0/goFn2"] = $goFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

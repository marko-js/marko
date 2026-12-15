// template.marko
const $template = "<a href=/next> </a>";
const $walks = " D l";
const $all = /*@__PURE__*/ _const("all", ($scope) => _text($scope["#text/1"], $scope.all.pending ? "going" : "idle"));
const $go__OR__pending = ($scope) => $all($scope, {
	go: $scope.go,
	pending: $scope.pending
});
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/3", ($scope) => {
	$go($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
	$go__OR__pending($scope);
}), "__tests__/template.marko_0_$pattern#3/action", ($scope) => $scope.$goFn, 1);
const $goFn3 = /*@__PURE__*/ _const("$goFn", ($scope) => $pattern2($scope, $scope.$goFn));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#a/0"], "click", function() {
	$scope.all.go();
}));
function $setup($scope) {
	$goFn3($scope, $goFn2);
	$setup__script($scope);
}
const $go = /*@__PURE__*/ _const("go");
const $pending = /*@__PURE__*/ _const("pending");
function $goFn2() {
	return new Promise(() => {});
}
_resumed["__tests__/template.marko_0/goFn2"] = $goFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

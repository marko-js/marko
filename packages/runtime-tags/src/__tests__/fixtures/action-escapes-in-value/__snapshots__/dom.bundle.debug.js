// template.marko
const $template = "<a href=/next> </a>";
const $walks = " D l";
const $all = /*@__PURE__*/ _const("all", ($scope) => _text($scope["#text/1"], $scope.all.pending ? "going" : "idle"));
const $go__OR__pending = ($scope) => $all($scope, {
	go: $scope.go,
	pending: $scope.pending
});
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/2", ($scope) => {
	$go($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
	$go__OR__pending($scope);
}), 0, 1, "__tests__/template.marko_0_$pattern#2/action");
const $go = /*@__PURE__*/ _const("go");
const $pending = /*@__PURE__*/ _const("pending");
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#a/0"], "click", function() {
	$scope.all.go();
}));
function $setup($scope) {
	$pattern2($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

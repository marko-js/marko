// template.marko
const $template = "<a href=/next> </a>";
const $walks = " D l";
const $go = _action_resume(/*@__PURE__*/ _let("go/4", ($scope) => {}), "go/4", ($scope) => $scope.$goFn, 0, "__tests__/template.marko_0_go#4/action");
const $goFn3 = /*@__PURE__*/ _const("$goFn", ($scope) => $go($scope, $scope.$goFn));
const $calls = /*@__PURE__*/ _let("calls/2", ($scope) => {
	_text($scope["#text/1"], $scope.calls);
	$goFn3($scope, $goFn2($scope));
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#a/0"], "click", function() {
	if (!$scope.go.pending) $scope.go();
}));
function $setup($scope) {
	$calls($scope, 0);
	$setup__script($scope);
}
const $goFn2 = ($scope) => function() {
	$calls($scope, +$scope.calls + 1);
};
_resumed["__tests__/template.marko_0/goFn2"] = $goFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

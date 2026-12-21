// template.marko
const $template = "<button> </button><button></button>";
const $walks = " D l b";
const $resetCount2__script = _script("__tests__/template.marko/effect/resetCount#2", ($scope) => _on($scope["#button/2"], "click", $scope.resetCount));
const $resetCount2 = /*@__PURE__*/ _const("resetCount", $resetCount2__script);
const $count__script = _script("__tests__/template.marko/effect/count#1", ($scope) => $scope.count);
const $count = /*@__PURE__*/ _let("count/3", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	$resetCount2($scope, $resetCount($scope));
	$count__script($scope);
});
const $setup__script = _script("__tests__/template.marko/effect#3", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $resetCount = ($scope) => function() {
	if ($scope.count > 0) {
		$count($scope, 0);
	}
};
_resumed["__tests__/template.marko/fn/$resetCount#0"] = $resetCount;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

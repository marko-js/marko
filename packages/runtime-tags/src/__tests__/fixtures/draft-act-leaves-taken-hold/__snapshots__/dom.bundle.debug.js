// template.marko
const $template = "<p> </p><button>b</button><button>c</button>";
const $walks = "D l b b";
const $d = /*@__PURE__*/ _draft("d/4", ($scope) => _text($scope["#text/0"], $scope.d));
const $saved = /*@__PURE__*/ _let("saved/3", ($scope) => $d($scope, $scope.saved));
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/7", ($scope) => $save($scope, $scope.$pattern[0])), ($scope) => $scope.$saveFn, 0, "__tests__/template.marko_0_$pattern#7/action");
const $saveFn3 = /*@__PURE__*/ _const("$saveFn", ($scope) => $pattern2($scope, $scope.$saveFn));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/1"], "click", function() {
		$scope.save("b");
	});
	_on($scope["#button/2"], "click", function() {
		$scope.save("c");
	});
});
function $setup($scope) {
	$saved($scope, "a");
	$saveFn3($scope, $saveFn2($scope));
	$setup__script($scope);
}
const $save = /*@__PURE__*/ _const("save");
const $saveFn2 = ($scope) => function(next) {
	$d($scope, next);
	return new Promise((resolve) => {
		(globalThis.settles ||= {})[next] = () => {
			$saved($scope, next);
			resolve();
		};
	});
};
_resumed["__tests__/template.marko_0/saveFn2"] = $saveFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

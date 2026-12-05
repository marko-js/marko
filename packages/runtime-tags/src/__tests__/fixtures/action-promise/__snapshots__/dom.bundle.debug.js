// template.marko
const $template = "<p><!> <!></p><button>b</button><button>c</button>";
const $walks = "D%c%l b b";
const $d = /*@__PURE__*/ _draft("d/5", ($scope) => _text($scope["#text/0"], $scope.d));
const $saved = /*@__PURE__*/ _let("saved/4", ($scope) => $d($scope, $scope.saved));
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/8", ($scope) => {
	$save($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), ($scope) => $scope.$saveFn, 1, "__tests__/template.marko_0_$pattern#8/action");
const $saveFn3 = /*@__PURE__*/ _const("$saveFn", ($scope) => $pattern2($scope, $scope.$saveFn));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/2"], "click", function() {
		$scope.save("b").catch(() => {});
	});
	_on($scope["#button/3"], "click", function() {
		$scope.save("c").catch(() => {});
	});
});
function $setup($scope) {
	$saved($scope, "a");
	$saveFn3($scope, $saveFn2($scope));
	$setup__script($scope);
}
const $save = /*@__PURE__*/ _const("save");
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/1"], $scope.pending ? "pending" : "idle"));
const $saveFn2 = ($scope) => function(next) {
	$d($scope, next);
	return new Promise((resolve, reject) => {
		globalThis.settle = {
			resolve() {
				$saved($scope, next);
				resolve();
			},
			reject
		};
	});
};
_resumed["__tests__/template.marko_0/saveFn2"] = $saveFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

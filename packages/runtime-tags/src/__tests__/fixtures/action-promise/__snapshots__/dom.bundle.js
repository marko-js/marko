// template.marko
const $d = /*@__PURE__*/ _draft(5, ($scope) => _text($scope.a, $scope.f));
const $saved = /*@__PURE__*/ _let(4, ($scope) => $d($scope, $scope.e));
const $pattern2 = _action(/*@__PURE__*/ _let(8, ($scope) => {
	$save($scope, $scope.i[0]);
	$pending($scope, $scope.i[1]);
}), ($scope) => $scope.h, 1, "a1");
const $setup__script = _script("a2", ($scope) => {
	_on($scope.c, "click", function() {
		$scope.j("b").catch(() => {});
	});
	_on($scope.d, "click", function() {
		$scope.j("c").catch(() => {});
	});
});
const $save = /*@__PURE__*/ _const(9);
const $pending = /*@__PURE__*/ _const(10, ($scope) => _text($scope.b, $scope.k ? "pending" : "idle"));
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
_resumed.a0 = $saveFn2;

// template.marko
const $d = /*@__PURE__*/ _draft(5, ($scope) => _text($scope.a, $scope.f));
const $saved = /*@__PURE__*/ _let(4, ($scope) => $d($scope, $scope.e));
const $save = _action(/*@__PURE__*/ _let(8, ($scope) => $save_pending($scope, $scope.i?.pending)), 8, ($scope) => $scope.h, ($_) => $save_pending, "a1");
const $setup__script = _script("a2", ($scope) => {
	_on($scope.c, "click", function() {
		$scope.i("b").catch(() => {});
	});
	_on($scope.d, "click", function() {
		$scope.i("c").catch(() => {});
	});
});
const $save_pending = /*@__PURE__*/ _const(9, ($scope) => _text($scope.b, $scope.j ? "pending" : "idle"));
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

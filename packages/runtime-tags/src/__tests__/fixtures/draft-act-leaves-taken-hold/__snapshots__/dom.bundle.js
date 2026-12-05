// template.marko
const $d = /*@__PURE__*/ _draft(4, ($scope) => _text($scope.a, $scope.e));
const $saved = /*@__PURE__*/ _let(3, ($scope) => $d($scope, $scope.d));
const $pattern2 = _action(/*@__PURE__*/ _let(7, ($scope) => $save($scope, $scope.h[0])), ($scope) => $scope.g, 0, "a1");
const $setup__script = _script("a2", ($scope) => {
	_on($scope.b, "click", function() {
		$scope.i("b");
	});
	_on($scope.c, "click", function() {
		$scope.i("c");
	});
});
const $save = /*@__PURE__*/ _const(8);
const $saveFn2 = ($scope) => function(next) {
	$d($scope, next);
	return new Promise((resolve) => {
		(globalThis.settles ||= {})[next] = () => {
			$saved($scope, next);
			resolve();
		};
	});
};
_resumed.a0 = $saveFn2;

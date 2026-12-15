// template.marko
const $d = /*@__PURE__*/ _draft(5, ($scope) => _text($scope.a, $scope.f));
const $n = /*@__PURE__*/ _let(4, ($scope) => $d($scope, `source ${$scope.e}`));
const $pattern2 = _action(/*@__PURE__*/ _let(8, ($scope) => $go($scope, $scope.i[0])), "a1", ($scope) => $scope.h);
const $setup__script = _script("a2", ($scope) => {
	_on($scope.c, "click", function() {
		$d($scope, "typed");
	});
	_on($scope.d, "click", function() {
		$n($scope, +$scope.e + 1);
	});
});
const $go__script = _script("a3", ($scope) => _on($scope.b, "click", $scope.j));
const $go = /*@__PURE__*/ _const(9, $go__script);
const $goFn2 = ($scope) => function() {
	$d($scope, "guess");
	return new Promise((resolve) => globalThis.settle = resolve);
};
_resumed.a0 = $goFn2;

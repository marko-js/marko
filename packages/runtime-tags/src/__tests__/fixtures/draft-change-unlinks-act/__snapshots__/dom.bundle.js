// template.marko
const $d = /*@__PURE__*/ _draft(5, ($scope) => _text($scope.a, $scope.f));
const $n = /*@__PURE__*/ _let(4, ($scope) => $d($scope, `source ${$scope.e}`));
const $go__script = _script("a3", ($scope) => _on($scope.b, "click", $scope.i));
const $go = _action(/*@__PURE__*/ _let(8, $go__script), 8, ($scope) => $scope.h, 0, "a1");
const $setup__script = _script("a2", ($scope) => {
	_on($scope.c, "click", function() {
		$d($scope, "typed");
	});
	_on($scope.d, "click", function() {
		$n($scope, +$scope.e + 1);
	});
});
const $goFn2 = ($scope) => function() {
	$d($scope, "guess");
};
_resumed.a0 = $goFn2;

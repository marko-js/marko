// template.marko
const $a__OR__value_b = ($scope) => _text($scope.b, void 0 !== $scope.g ? $scope.g : $scope.f);
const $value = /*@__PURE__*/ _let(4, ($scope) => {
	$a($scope, $scope.e.a);
	$value_b($scope, $scope.e.b);
	$a__OR__value_b($scope);
});
const $a = /*@__PURE__*/ _const(5, ($scope) => _text($scope.a, $scope.f));
const $value_b = /*@__PURE__*/ _const(6);
const $setup__script = _script("a0", ($scope) => {
	_on($scope.c, "click", function() {
		$value($scope, {
			a: 2,
			b: 3
		});
	});
	_on($scope.d, "click", function() {
		$value($scope, { a: 4 });
	});
});

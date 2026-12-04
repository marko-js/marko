// template.marko
const $a2 = /*@__PURE__*/ _let(8, ($scope) => $a_v($scope, $scope.i?.v));
const $b = /*@__PURE__*/ _let(7, ($scope) => {
	_text($scope.a, $scope.h);
	$a2($scope, {
		v: $scope.h,
		self: $a($scope)
	});
});
const $a_v = /*@__PURE__*/ _const(9, ($scope) => _text($scope.b, $scope.j));
const $setup__script = _script("a1", ($scope) => {
	_on($scope.c, "click", function() {
		$b($scope, $scope.h + "!");
	});
	_on($scope.d, "click", function() {
		console.log($scope.i.v, $scope.i.self() === $scope.i);
	});
});
const $a = ($scope) => () => $scope.i;
_resumed.a0 = $a;

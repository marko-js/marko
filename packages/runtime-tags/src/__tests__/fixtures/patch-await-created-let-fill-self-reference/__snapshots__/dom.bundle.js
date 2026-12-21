// tags/show-await.marko
const $await_content__seen = _let(8, ($scope) => _text($scope.c, $scope.i));
const $await_content__setup__script = _script("b1", ($scope) => _on($scope.d, "click", function() {
	$await_content__seen($scope, `${$scope.h.v} ${$scope.h.self() === $scope.h}`);
}));
const $await_content__a = _fill("b4", /*@__PURE__*/ _let(7));
const $await_content__b = _let(6, ($scope) => {
	_text($scope.a, $scope.g);
	$await_content__a($scope, {
		v: $scope.g,
		self: $a($scope)
	});
});
const $a = ($scope) => () => $scope.h;
_resumed.b0 = $a;

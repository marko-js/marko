// template.marko
const $if_content__$pattern = _action(_let(2, ($scope) => {
	$if_content__busy($scope, $scope.c[0]);
	$if_content__pending($scope, $scope.c[1]);
}), "a0", 0, 1);
const $if_content__busy = /*@__PURE__*/ _const(3);
const $if_content__pending = /*@__PURE__*/ _const(4, ($scope) => _text($scope.b, $scope.e ? "busy" : "idle"));
const $if_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$scope.d();
}));

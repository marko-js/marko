// tags/toggle.marko
const $input_user_bio__OR__input_user_name__OR__open = /*@__PURE__*/ _or_setup("d2", 8, ($scope) => _text($scope.b, $scope.h ? $scope.f : $scope.g), 2);
const $open = /*@__PURE__*/ _fill("d1", /*@__PURE__*/ _let(7, $input_user_bio__OR__input_user_name__OR__open));
const $setup__script$1 = _script("d0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.h);
}));

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(12, ($scope) => _text($scope.b, $scope.m)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.m + 1);
}));

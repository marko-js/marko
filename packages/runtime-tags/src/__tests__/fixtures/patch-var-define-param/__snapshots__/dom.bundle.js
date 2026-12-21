// tags/labeler.marko
const $input_title = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	_return($scope, "[" + $scope.d + "]");
});

// template.marko
const $Row_content__input_suffix__OR__value = /*@__PURE__*/ _or_setup("a5", 6, ($scope) => $input_title($scope.a, $scope.f + $scope._.e));
const $Row_content__label = _var_resume("a1", ($scope, label) => _text($scope.c, label));
const $Row_content__value = /*@__PURE__*/ _const(5, $Row_content__input_suffix__OR__value);
const $n = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(5, ($scope) => $Row_content__value($scope.a, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.f + 1);
}));

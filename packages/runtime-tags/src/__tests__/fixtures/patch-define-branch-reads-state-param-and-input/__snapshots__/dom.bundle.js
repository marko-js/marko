// template.marko
const $for_content__input_n__OR__p_t = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.e + $scope._._.g + $scope.M), "a5");
const $for_content__p_t = /*@__PURE__*/ _for_closure(1, $for_content__input_n__OR__p_t, "a12", 12);
const $if_content__input_n__OR__p_t = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.e + $scope._._.g), "a1");
const $if_content__p_t = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_n__OR__p_t, "a13");
const $D_content__tag_input_t = /*@__PURE__*/ _const(4, ($scope) => {
	$if_content__p_t($scope);
	$for_content__p_t($scope);
});
const $s = /*@__PURE__*/ _fill_let("a11", 8, ($scope) => {
	$D_content__tag_input_t($scope.a, $scope.i);
	_text($scope.c, $scope.i);
});
const $setup__script = _script("a9", ($scope) => _on($scope.b, "click", function() {
	$s($scope, +$scope.i + 1);
}));

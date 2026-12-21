// template.marko
const $for_content__input_n__OR__p_t = /*@__PURE__*/ _or_setup("a13", 1, ($scope) => _text($scope.a, $scope._.e + $scope._._.g + $scope.M));
const $for_content__p_t = /*@__PURE__*/ _register("a12", /*@__PURE__*/ _for_closure(1, $for_content__input_n__OR__p_t, 12));
const $if_content__input_n__OR__p_t = /*@__PURE__*/ _or_setup("a10", 1, ($scope) => _text($scope.a, $scope._.e + $scope._._.g));
const $if_content__p_t = /*@__PURE__*/ _register("a9", /*@__PURE__*/ _if_closure(0, 0, $if_content__input_n__OR__p_t));
const $D_content__tag_input_t = /*@__PURE__*/ _const(4, ($scope) => {
	$if_content__p_t($scope);
	$for_content__p_t($scope);
});
const $s = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(8, ($scope) => {
	$D_content__tag_input_t($scope.a, $scope.i);
	_text($scope.c, $scope.i);
}));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$s($scope, +$scope.i + 1);
}));

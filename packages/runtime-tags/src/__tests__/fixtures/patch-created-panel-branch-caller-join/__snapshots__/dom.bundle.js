// tags/panel.marko
const $if_content__input_a__OR__input_b = /*@__PURE__*/ _or_setup("b3", 1, ($scope) => _text($scope.a, $scope._.e + ":" + $scope._.f));
const $if_content__input_a = /*@__PURE__*/ _register("b1", /*@__PURE__*/ _if_closure(0, 0, $if_content__input_a__OR__input_b));
const $input_a = /*@__PURE__*/ _const(4, $if_content__input_a);

// template.marko
const $if_content__count = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_a($scope.a, $scope._.h)));
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, $if_content__count));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$count($scope, +$scope.h + 1);
}));

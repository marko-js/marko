// tags/inner.marko
const $if_content__input_label__OR__v = /*@__PURE__*/ _or_setup("b2", 2, ($scope) => _text($scope.a, $scope.b + $scope._.e));
const $if_content__input_label = /*@__PURE__*/ _register("b1", /*@__PURE__*/ _if_closure(0, 0, $if_content__input_label__OR__v));
const $input_label = /*@__PURE__*/ _const(4, $if_content__input_label);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

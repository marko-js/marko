// tags/inner.marko
const $if_content__input_label__OR__v = /*@__PURE__*/ _or(2, ($scope) => _text($scope.a, $scope.b + $scope._.e), "b0");
const $if_content__input_label = /*@__PURE__*/ _if_closure(0, 0, $if_content__input_label__OR__v, "b2");
const $input_label = /*@__PURE__*/ _const(4, $if_content__input_label);

// template.marko
const $label = /*@__PURE__*/ _fill_let("a1", 5, ($scope) => $input_label($scope.b, $scope.f));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

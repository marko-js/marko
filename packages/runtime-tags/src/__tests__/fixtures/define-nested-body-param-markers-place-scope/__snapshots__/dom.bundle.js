// tags/child.marko
const $Inner_content__x__OR__p = /*@__PURE__*/ _or(4, ($scope) => _text($scope.a, $scope._.e + $scope.d));
const $Inner_content__p = /*@__PURE__*/ _const(3, $Inner_content__x__OR__p);
const $Outer_content__input_label = /*@__PURE__*/ _closure_get(4, ($scope) => {
	_text($scope.a, $scope._.d);
	$Inner_content__p($scope.b, $scope._.d);
}, 0, "b2");
const $input_label__closure = /*@__PURE__*/ _closure($Outer_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $n = /*@__PURE__*/ _let(2, ($scope) => $input_label($scope.a, $scope.c));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.c + 1);
}));

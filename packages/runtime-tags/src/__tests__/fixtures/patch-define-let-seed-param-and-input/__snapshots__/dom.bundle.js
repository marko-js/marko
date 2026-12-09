// tags/card.marko
const $Row_content__text = _let(5, ($scope) => _text($scope.a, $scope.f));
const $Row_content__input_prefix__OR__label = /*@__PURE__*/ _or(4, ($scope) => $Row_content__text($scope, `${$scope._.d} ${$scope.d}`), "b2");
const $Row_content__label = /*@__PURE__*/ _const(3, $Row_content__input_prefix__OR__label);
const $input_first = ($scope, input_first) => $Row_content__label($scope.a, input_first);

// template.marko
const $if_content__first = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $input_first($scope.a, $scope._.h), "a4");
const $first = /*@__PURE__*/ _fill_let("a3", 7, ($scope) => {
	_text($scope.b, $scope.h);
	$if_content__first($scope);
});
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$first($scope, $scope.h + "!");
}));

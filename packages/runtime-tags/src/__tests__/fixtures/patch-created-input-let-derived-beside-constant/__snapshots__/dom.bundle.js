// template.marko
const $if_content2__shown = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g), "a5");
const $if_content__shown = /*@__PURE__*/ _const(6, $if_content2__shown);
const $if_content__label__OR__mark = /*@__PURE__*/ _or(5, ($scope) => $if_content__shown($scope, $scope.d + $scope.e), "a4");
const $if_content__label = /*@__PURE__*/ _const(3, $if_content__label__OR__mark);
const $if_content__flip = _let(2, ($scope) => $if_content__label($scope, $scope.c ? "two" : "one"));
const $if_content__setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$if_content__flip($scope, false);
}));

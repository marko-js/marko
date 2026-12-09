// template.marko
const $if_content2__pick = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.j), "a7");
const $Pick_content__pick = /*@__PURE__*/ _const(9, $if_content2__pick);
const $Pick_content__flip__OR__one__OR__two = /*@__PURE__*/ _or(8, ($scope) => $Pick_content__pick($scope, $scope.f ? $scope.h : $scope.g), "a6", 2);
const $Pick_content__setup__script = _script("a3", ($scope) => _on($scope.b, "click", function() {
	$Pick_content__flip($scope, false);
}));
const $Pick_content__flip = /*@__PURE__*/ _fill_let("a4", 5, $Pick_content__flip__OR__one__OR__two);

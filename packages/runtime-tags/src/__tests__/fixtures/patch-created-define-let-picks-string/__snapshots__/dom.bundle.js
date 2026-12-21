// template.marko
const $if_content2__pick = /*@__PURE__*/ _register("a7", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.j)));
const $Pick_content__pick = /*@__PURE__*/ _const(9, $if_content2__pick);
const $Pick_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("a5", 8, ($scope) => $Pick_content__pick($scope, $scope.f ? $scope.h : $scope.g), 2);
const $Pick_content__setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$Pick_content__flip($scope, false);
}));
const $Pick_content__flip = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(5, $Pick_content__flip__OR__one__OR__two));

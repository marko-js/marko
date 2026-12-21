// template.marko
const $if_content__pick = /*@__PURE__*/ _register("a5", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.b, $scope._.k)));
const $for_content__pick = /*@__PURE__*/ _const(10, $if_content__pick);
const $for_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("a3", 9, ($scope) => $for_content__pick($scope, $scope.g ? $scope.i : $scope.h), 2);
const $for_content__setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$for_content__flip($scope, false);
}));
const $for_content__flip = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(6, $for_content__flip__OR__one__OR__two));

// template.marko
const $if_content__pick = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.b, $scope._.k), "a5");
const $for_content__pick = /*@__PURE__*/ _const(10, $if_content__pick);
const $for_content__flip__OR__one__OR__two = /*@__PURE__*/ _or(9, ($scope) => $for_content__pick($scope, $scope.g ? $scope.i : $scope.h), "a4", 2);
const $for_content__setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$for_content__flip($scope, false);
}));
const $for_content__flip = /*@__PURE__*/ _fill_let("a3", 6, $for_content__flip__OR__one__OR__two);

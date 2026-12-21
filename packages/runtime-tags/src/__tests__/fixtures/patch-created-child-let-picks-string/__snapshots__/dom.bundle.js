// tags/pick-box.marko
const $if_content__pick = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.k)));
const $pick = /*@__PURE__*/ _const(10, $if_content__pick);
const $flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("b2", 9, ($scope) => $pick($scope, $scope.g ? $scope.i : $scope.h), 2);
const $setup__script = _script("b0", ($scope) => _on($scope.b, "click", function() {
	$flip($scope, false);
}));
const $flip = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(6, $flip__OR__one__OR__two));

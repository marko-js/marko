// template.marko
const $if_content3__pick = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g), "a10");
const $if_content2__pick = /*@__PURE__*/ _const(6, $if_content3__pick);
const $if_content2__flip__OR__one__OR__two = /*@__PURE__*/ _or(5, ($scope) => $if_content2__pick($scope, $scope.c ? $scope.e : $scope.d), "a9", 2);
const $if_content2__flip = /*@__PURE__*/ _fill_let("a8", 2, $if_content2__flip__OR__one__OR__two);
const $if_content2__setup__script = _script("a6", ($scope) => _on($scope.b, "click", function() {
	$if_content2__flip($scope, false);
}));

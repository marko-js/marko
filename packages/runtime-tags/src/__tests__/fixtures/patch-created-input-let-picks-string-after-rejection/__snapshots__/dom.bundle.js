// template.marko
const $if_content3__pick = /*@__PURE__*/ _register("a10", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g)));
const $if_content2__pick = /*@__PURE__*/ _const(6, $if_content3__pick);
const $if_content2__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("a8", 5, ($scope) => $if_content2__pick($scope, $scope.c ? $scope.e : $scope.d), 2);
const $if_content2__flip = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(2, $if_content2__flip__OR__one__OR__two));
const $if_content2__setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$if_content2__flip($scope, false);
}));

// template.marko
const $if_content2__pick_v = /*@__PURE__*/ _register("a6", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.h)));
const $if_content__pick = ($scope, pick) => $if_content__pick_v($scope, pick?.v);
const $if_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("a4", 5, ($scope) => $if_content__pick($scope, $scope.c ? $scope.e : $scope.d), 2);
const $if_content__flip = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, $if_content__flip__OR__one__OR__two));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$if_content__flip($scope, true);
}));
const $if_content__pick_v = /*@__PURE__*/ _const(7, $if_content2__pick_v);

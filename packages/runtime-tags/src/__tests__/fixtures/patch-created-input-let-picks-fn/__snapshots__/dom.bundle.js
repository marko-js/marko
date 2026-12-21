// template.marko
const $if_content2__pick = /*@__PURE__*/ _register("a8", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _text($scope.a, $scope._.g(10))));
const $if_content__pick = /*@__PURE__*/ _const(6, $if_content2__pick);
const $if_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("a6", 5, ($scope) => $if_content__pick($scope, $scope.c ? $scope.e : $scope.d), 2);
const $if_content__flip = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(2, $if_content__flip__OR__one__OR__two));
const $if_content__setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$if_content__flip($scope, true);
}));
function $one(v) {
	return v + 1;
}
function $two(v) {
	return v + 2;
}
_resumed.a0 = $one;
_resumed.a1 = $two;

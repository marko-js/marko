// template.marko
const $if_content__flip__OR__one__OR__two = /*@__PURE__*/ _or_setup("a6", 6, ($scope) => _text($scope.a, $scope.d ? $scope.f : $scope.e), 2);
const $if_content__flip__OR__add1__OR__add = /*@__PURE__*/ _or_setup("a7", 10, ($scope) => _text($scope.b, ($scope.d ? $scope.j : $scope.i)(10)), 2);
const $if_content__flip = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(3, ($scope) => {
	$if_content__flip__OR__one__OR__two($scope);
	$if_content__flip__OR__add1__OR__add($scope);
}));
const $if_content__setup__script = _script("a2", ($scope) => _on($scope.c, "click", function() {
	$if_content__flip($scope, false);
}));
function $add(v) {
	return v + 1;
}
function $add2(v) {
	return v + 2;
}
_resumed.a0 = $add;
_resumed.a1 = $add2;

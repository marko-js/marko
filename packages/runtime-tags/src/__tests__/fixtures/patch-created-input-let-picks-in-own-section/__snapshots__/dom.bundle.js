// template.marko
const $if_content__flip__OR__one__OR__two = /*@__PURE__*/ _or(6, ($scope) => _text($scope.a, $scope.d ? $scope.f : $scope.e), "a6", 2);
const $if_content__flip__OR__add1__OR__add = /*@__PURE__*/ _or(10, ($scope) => _text($scope.b, ($scope.d ? $scope.j : $scope.i)(10)), "a7", 2);
const $if_content__flip = /*@__PURE__*/ _fill_let("a4", 3, ($scope) => {
	$if_content__flip__OR__one__OR__two($scope);
	$if_content__flip__OR__add1__OR__add($scope);
});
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

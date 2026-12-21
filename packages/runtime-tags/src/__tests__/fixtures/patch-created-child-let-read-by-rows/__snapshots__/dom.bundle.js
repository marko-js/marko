// tags/picker.marko
const $for_content__sel__OR__item = /*@__PURE__*/ _or_setup("b3", 5, ($scope) => _text($scope.b, $scope.e === $scope._.b ? "*" : ""));
const $for_content__sel = /*@__PURE__*/ _for_closure(0, $for_content__sel__OR__item, 2);
const $for_content__setup__script = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$sel($scope._, $scope.e);
}));
const $sel = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(1, $for_content__sel));

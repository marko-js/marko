// template.marko
const $for_content__sel__OR__item = /*@__PURE__*/ _or_setup("a6", 5, ($scope) => _text($scope.b, $scope.e === $scope._.c ? "*" : ""));
const $for_content__sel = /*@__PURE__*/ _for_closure(0, $for_content__sel__OR__item, 8);
const $for_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__sel($scope._, $scope.e);
}));
const $if_content__sel = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, $for_content__sel));

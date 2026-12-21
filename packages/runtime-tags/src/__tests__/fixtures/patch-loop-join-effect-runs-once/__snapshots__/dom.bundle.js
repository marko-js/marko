// tags/child.marko
const $for_content__input_a__OR__item__script = _script_patch(_filled_id("b0 ^e c"), ($scope) => console.log("run", $scope.c + $scope._.e));
const $for_content__input_a__OR__item = /*@__PURE__*/ _or_setup("b3", 3, ($scope) => {
	_text($scope.a, $scope._.e + $scope.c);
	$for_content__input_a__OR__item__script($scope);
});
const $for_content__input_a = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _for_closure(0, $for_content__input_a__OR__item, 5));
const $input_a = /*@__PURE__*/ _const(4, $for_content__input_a);

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_a($scope.a, "m" + $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$n($scope, +$scope.f + 1);
}));

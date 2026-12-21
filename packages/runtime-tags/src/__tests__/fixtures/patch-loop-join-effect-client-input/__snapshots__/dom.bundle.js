// tags/child.marko
const $for_content__input_a__OR__item__script = _script_patch(_filled_id("b0 ^e d"), ($scope) => $scope.b.textContent = "s:" + $scope.d + $scope._.e);
const $for_content__input_a__OR__item = /*@__PURE__*/ _or_setup("b3", 4, ($scope) => {
	_text($scope.a, $scope._.e + $scope.d);
	$for_content__input_a__OR__item__script($scope);
});
const $for_content__input_a = /*@__PURE__*/ _register("b2", /*@__PURE__*/ _for_closure(0, $for_content__input_a__OR__item, 5));
const $input_a = /*@__PURE__*/ _const(4, $for_content__input_a);

// template.marko
const $n = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(7, ($scope) => $input_a($scope.b, "m" + $scope.h)));
const $setup__script = _script("a0", ($scope) => _on($scope.c, "click", function() {
	$n($scope, +$scope.h + 1);
}));

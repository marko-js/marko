// template.marko
const $wrap_content__input_a__OR__n = /*@__PURE__*/ _or_setup("a5", 4, ($scope) => _text($scope.b, $scope._.d + $scope.d));
const $wrap_content__input_a__script = _script_patch(_filled_id("a1 ^d"), ($scope) => {
	$scope.c.textContent = String($scope._.d);
	$scope.c.dataset.runs = String(+($scope.c.dataset.runs || 0) + 1);
});
const $wrap_content__n = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(3, $wrap_content__input_a__OR__n));
const $wrap_content__setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$wrap_content__n($scope, +$scope.d + 1);
}));

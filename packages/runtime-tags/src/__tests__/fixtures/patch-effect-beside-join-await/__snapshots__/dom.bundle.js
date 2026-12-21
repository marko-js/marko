// template.marko
const $await_content__input_a__OR__n = /*@__PURE__*/ _or_setup("a5", 4, ($scope) => _text($scope.b, $scope._.d + $scope.d));
const $await_content__input_a__script = _script_patch(_filled_id("a0 ^d"), ($scope) => {
	$scope.c.textContent = String($scope._.d);
	$scope.c.dataset.runs = String(+($scope.c.dataset.runs || 0) + 1);
});
const $await_content__n = /*@__PURE__*/ _fill("a4", /*@__PURE__*/ _let(3, $await_content__input_a__OR__n));
const $await_content__setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$await_content__n($scope, +$scope.d + 1);
}));

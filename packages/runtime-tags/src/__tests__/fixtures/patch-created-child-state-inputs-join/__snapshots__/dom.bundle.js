// tags/child.marko
const $input_a__OR__input_b__script = _script_patch("b0 c d", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.c, $scope.d);
});
const $input_a__OR__input_b = /*@__PURE__*/ _or(4, $input_a__OR__input_b__script, "b1");
const $input_a = /*@__PURE__*/ _const(2, $input_a__OR__input_b);
const $input_b = /*@__PURE__*/ _const(3, $input_a__OR__input_b);

// template.marko
const $if_content__q = /*@__PURE__*/ _fill_let("a1", 3, ($scope) => {
	_text($scope.b, $scope.d);
	$input_a($scope.c, $scope.d);
});
const $if_content__r = _fill_let("a2", 4, ($scope) => $input_b($scope.c, $scope.e));
const $if_content__setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$if_content__q($scope, $scope.d + "!");
}));

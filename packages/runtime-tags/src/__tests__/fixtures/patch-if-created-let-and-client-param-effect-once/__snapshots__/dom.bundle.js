// tags/panel.marko
const $if_content__input_label__OR__n__script = _script_patch(_filled_id("b0 ^e"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.d, $scope._.e);
});
const $if_content__input_label__OR__n = /*@__PURE__*/ _or_setup("b5", 4, $if_content__input_label__OR__n__script);
const $if_content__input_label = /*@__PURE__*/ _register("b4", /*@__PURE__*/ _if_closure(0, 0, ($scope) => {
	_text($scope.c, $scope._.e);
	$if_content__input_label__OR__n($scope);
}));
const $if_content__n = /*@__PURE__*/ _fill("b3", /*@__PURE__*/ _let(3, ($scope) => {
	_text($scope.b, $scope.d);
	$if_content__input_label__OR__n($scope);
}));
const $if_content__setup__script = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$if_content__n($scope, +$scope.d + 1);
}));
const $input_label = /*@__PURE__*/ _const(4, $if_content__input_label);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

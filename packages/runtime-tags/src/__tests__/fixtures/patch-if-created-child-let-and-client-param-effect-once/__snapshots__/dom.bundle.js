// tags/my-tag.marko
const $input_v__OR__n__script = _script_patch(_filled_id("b0 f"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.g, $scope.f);
});
const $input_v__OR__n = /*@__PURE__*/ _or_setup("b3", 7, $input_v__OR__n__script);
const $n = /*@__PURE__*/ _fill("b2", /*@__PURE__*/ _let(6, ($scope) => {
	_text($scope.b, $scope.g);
	$input_v__OR__n($scope);
}));
const $setup__script$1 = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
const $input_v = /*@__PURE__*/ _const(5, ($scope) => {
	_text($scope.c, $scope.f);
	$input_v__OR__n($scope);
});

// tags/panel.marko
const $if_content__input_label = /*@__PURE__*/ _register("c1", /*@__PURE__*/ _if_closure(0, 0, ($scope) => $input_v($scope.a, $scope._.e)));
const $input_label = /*@__PURE__*/ _const(4, $if_content__input_label);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

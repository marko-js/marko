// tags/panel.marko
const $catch_content__input_label__OR__n__script = _script_patch(_filled_id("b1 ^d"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.d, $scope._.d);
});
const $catch_content__input_label__OR__n = /*@__PURE__*/ _or_setup("b7", 4, $catch_content__input_label__OR__n__script);
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("b3", 5, ($scope) => {
	_text($scope.c, $scope._.d);
	$catch_content__input_label__OR__n($scope);
}, 0, "b6", 0);
const $catch_content__n = /*@__PURE__*/ _fill("b5", /*@__PURE__*/ _let(3, ($scope) => {
	_text($scope.b, $scope.d);
	$catch_content__input_label__OR__n($scope);
}));
const $catch_content__setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$catch_content__n($scope, +$scope.d + 1);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__n($scope, 0);
	$catch_content__setup__script($scope);
};
const $catch_content = _content$1("b0", "<button class=inc> </button><em> </em>", " D lD ", $catch_content__setup);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

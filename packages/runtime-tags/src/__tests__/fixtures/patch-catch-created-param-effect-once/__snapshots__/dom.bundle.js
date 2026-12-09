// tags/panel.marko
const $catch_content__input_label__script = _script_patch("b0 ^d", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope._.d);
});
const $catch_content__input_label = /*@__PURE__*/ _closure_get(5, ($scope) => {
	_text($scope.a, $scope._.d);
	$catch_content__input_label__script($scope);
}, "b1", 0, "b4", 0);
const $catch_content = _content$1("b3", "<em> </em>", "D ", $catch_content__input_label);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill_let("a1", 5, ($scope) => $input_label($scope.b, $scope.f));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

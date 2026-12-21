// tags/panel.marko
const $placeholder_content = _content$1("b6", "loading");
const $catch_content__input_label__script = _script_patch(_filled_id("b2 ^^^e"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope._._._.e);
});
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("b3", 7, ($scope) => {
	_text($scope.a, $scope._._._.e);
	$catch_content__input_label__script($scope);
}, ($scope) => $scope._._._, "b9", 0);
const $catch_content = _content$1("b1", "<em> </em>", "D ", $catch_content__input_label);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const(4, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_label($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.g + "!");
}));

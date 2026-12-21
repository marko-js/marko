// tags/panel.marko
const $catch_content__input_label__OR__err_message__script = _script_patch(_filled_id("b1 ^d"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope._.d, $scope.d);
});
const $catch_content__input_label__OR__err_message = /*@__PURE__*/ _or_setup("b5", 4, $catch_content__input_label__OR__err_message__script);
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("b2", 5, $catch_content__input_label__OR__err_message, 0, "b4", 0);
const $catch_content__setup = $catch_content__input_label;
const $catch_content__err_message = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	$catch_content__input_label__OR__err_message($scope);
});
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content$1("b0", "<b> </b>", "D ", $catch_content__setup, $catch_content__$params);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

// tags/panel.marko
function boom(error) {
	throw error;
}
const $try_content__input_label__OR__input_error = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.e ? boom($scope._.e) : $scope._.d), "b5");
const $try_content__input_label = /*@__PURE__*/ _closure_get(5, $try_content__input_label__OR__input_error, "b3");
const $catch_content__text__script = _script_patch("b0 f", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.f);
});
const $catch_content__text = /*@__PURE__*/ _const(5, ($scope) => {
	_text($scope.a, $scope.f);
	$catch_content__text__script($scope);
});
const $catch_content__input_label__OR__err_message = /*@__PURE__*/ _or(4, ($scope) => $catch_content__text($scope, `${$scope._.d}: ${$scope.d}`), "b2");
const $catch_content__input_label = /*@__PURE__*/ _closure_get(5, $catch_content__input_label__OR__err_message, "b1", 0, "b7", 0);
const $catch_content__setup = $catch_content__input_label;
const $catch_content__err_message = /*@__PURE__*/ _const(3, $catch_content__input_label__OR__err_message);
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content$1("b6", "<b> </b>", "D ", $catch_content__setup, $catch_content__$params);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label, $try_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill_let("a1", 5, ($scope) => $input_label($scope.b, $scope.f));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

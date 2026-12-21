// tags/panel.marko
function boom(error) {
	throw error;
}
const $try_content__input_label__OR__input_error = /*@__PURE__*/ _or_setup("b10", 1, ($scope) => _text($scope.a, $scope._.e ? boom($scope._.e) : $scope._.d));
const $try_content__input_label = /*@__PURE__*/ _closure_get_setup("b4", 5, $try_content__input_label__OR__input_error);
const $catch_content__input_label__OR__n__script = _script_patch(_filled_id("b1 ^d"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope._.d + $scope.c);
});
const $catch_content__input_label__OR__n = /*@__PURE__*/ _or_setup("b8", 3, ($scope) => {
	_text($scope.b, $scope._.d + $scope.c);
	$catch_content__input_label__OR__n__script($scope);
});
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("b3", 5, $catch_content__input_label__OR__n, 0, "b7", 0);
const $catch_content__n = /*@__PURE__*/ _fill("b6", /*@__PURE__*/ _let(2, $catch_content__input_label__OR__n));
const $catch_content__setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$catch_content__n($scope, +$scope.c + 1);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__n($scope, 0);
	$catch_content__setup__script($scope);
};
const $catch_content = _content$1("b0", "<button class=inc> </button>", " D ", $catch_content__setup);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label, $try_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

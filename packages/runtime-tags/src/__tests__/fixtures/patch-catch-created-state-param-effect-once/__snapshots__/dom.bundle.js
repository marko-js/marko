// tags/panel.marko
const $catch_content__text__script = _script("b1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.e);
});
const $catch_content__text = /*@__PURE__*/ _const(4, ($scope) => {
	_text($scope.b, $scope.e);
	$catch_content__text__script($scope);
});
const $catch_content__input_label__OR__count = /*@__PURE__*/ _or_setup("b7", 3, ($scope) => $catch_content__text($scope, `${$scope._.d}: ${$scope.c}`));
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("b3", 5, $catch_content__input_label__OR__count, 0, "b6", 0);
const $catch_content__count = /*@__PURE__*/ _fill("b5", /*@__PURE__*/ _let(2, $catch_content__input_label__OR__count));
const $catch_content__setup__script = _script("b2", ($scope) => _on($scope.a, "click", function() {
	$catch_content__count($scope, +$scope.c + 1);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__count($scope, 0);
	$catch_content__setup__script($scope);
};
const $catch_content = _content$1("b0", "<button class=count> </button>", " D ", $catch_content__setup);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

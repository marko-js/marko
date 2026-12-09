// tags/my-tag.marko
const $template = "<button class=inc> </button><em> </em>";
const $walks = " D lD l";
const $input_v__OR__n__script = _script_patch("b0 f", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.g, $scope.f);
});
const $input_v__OR__n = /*@__PURE__*/ _or(7, $input_v__OR__n__script, "b2");
const $n = /*@__PURE__*/ _fill_let("b3", 6, ($scope) => {
	_text($scope.b, $scope.g);
	$input_v__OR__n($scope);
});
const $setup__script$1 = _script("b1", ($scope) => _on($scope.a, "click", function() {
	$n($scope, +$scope.g + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$setup__script$1($scope);
}
const $input_v = /*@__PURE__*/ _const(5, ($scope) => {
	_text($scope.c, $scope.f);
	$input_v__OR__n($scope);
});

// tags/panel.marko
const $catch_content__input_label = /*@__PURE__*/ _closure_get(5, ($scope) => $input_v($scope.a, $scope._.d), "c0", 0, "c3", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$setup($scope.a);
};
const $catch_content = _content$1("c2", $template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks), $catch_content__setup);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill_let("a1", 5, ($scope) => $input_label($scope.b, $scope.f));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

// tags/panel.marko
const $Message_content__walks = "D l";
const $Message_content__template = "<em> </em>";
const $Message_content__input_label__OR__text__script = _script_patch(_filled_id("b2 ^^d d"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.d, $scope._._.d);
});
const $Message_content__input_label__OR__text = /*@__PURE__*/ _or_setup("b6", 4, $Message_content__input_label__OR__text__script);
const $Message_content__input_label = /*@__PURE__*/ _closure_get_setup("b3", 5, $Message_content__input_label__OR__text, ($scope) => $scope._._, "b5", 0);
const $Message_content__setup = $Message_content__input_label;
const $Message_content__text = /*@__PURE__*/ _const(3, ($scope) => {
	_text($scope.a, $scope.d);
	$Message_content__input_label__OR__text($scope);
});
const $catch_content__setup = ($scope) => {
	$scope.a._ = $scope;
	$Message_content__setup($scope.a);
};
const $catch_content__$params = ($scope, err) => $Message_content__text($scope.a, err?.message);
const $catch_content = _content$1("b0", $Message_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Message_content__walks), $catch_content__setup, $catch_content__$params);
const $input_label__closure = /*@__PURE__*/ _closure($Message_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

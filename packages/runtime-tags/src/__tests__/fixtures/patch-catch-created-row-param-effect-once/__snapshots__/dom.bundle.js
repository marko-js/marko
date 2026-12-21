// tags/panel.marko
const $for_content__input_label__OR__item__script = _script_patch(_filled_id("b2 ^^e c"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.c, $scope._._.e);
});
const $for_content__input_label__OR__item = /*@__PURE__*/ _or_setup("b8", 3, $for_content__input_label__OR__item__script);
const $for_content__input_label = /*@__PURE__*/ _closure_get_setup("b3", 7, $for_content__input_label__OR__item, ($scope) => $scope._._, "b7", 0);
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed(1, "<em> </em>", "D ", $for_content__input_label, /* @__PURE__ */ _const(2, ($scope) => {
	_text($scope.a, $scope.c);
	$for_content__input_label__OR__item($scope);
}));
const $catch_content__input_items = /*@__PURE__*/ _closure_get_setup("b1", 6, ($scope) => $catch_content__for($scope, [$scope._.d]), 0, "b5", 0);
const $catch_content__setup = $catch_content__input_items;
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b0", "<b> </b><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $input_label__closure = /*@__PURE__*/ _closure($for_content__input_label);
const $input_label = /*@__PURE__*/ _const(4, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $input_label($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.g + "!");
}));

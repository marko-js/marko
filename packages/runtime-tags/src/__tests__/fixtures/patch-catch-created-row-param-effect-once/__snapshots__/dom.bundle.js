// tags/panel.marko
const $for_content__input_label__OR__item__script = _script_patch("b0 ^^e c", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.c, $scope._._.e);
});
const $for_content__input_label__OR__item = /*@__PURE__*/ _or(3, $for_content__input_label__OR__item__script, "b2");
const $for_content__input_label = /*@__PURE__*/ _closure_get(7, $for_content__input_label__OR__item, "b1", ($scope) => $scope._._, "b9", 0);
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed(1, "<em> </em>", "D ", $for_content__input_label, /* @__PURE__ */ _const(2, ($scope) => {
	_text($scope.a, $scope.c);
	$for_content__input_label__OR__item($scope);
}));
const $catch_content__input_items = /*@__PURE__*/ _closure_get(6, ($scope) => $catch_content__for($scope, [$scope._.d]), "b6", 0, "b8", 0);
const $catch_content__setup = $catch_content__input_items;
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("b5", "<b> </b><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $input_label__closure = /*@__PURE__*/ _closure($for_content__input_label);
const $input_label = /*@__PURE__*/ _const(4, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill_let("a1", 6, ($scope) => $input_label($scope.b, $scope.g));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.g + "!");
}));

// tags/panel.marko
const $await_content__input_label__OR__message__script = _script_patch(_filled_id("b1 ^^d"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.c, $scope._._.d);
});
const $await_content__input_label__OR__message = /*@__PURE__*/ _or_setup("b6", 3, $await_content__input_label__OR__message__script);
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("b2", 5, $await_content__input_label__OR__message, ($scope) => $scope._._, "b5", 0);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = /* @__PURE__ */ _const(2, ($scope) => {
	_text($scope.a, $scope.c);
	$await_content__input_label__OR__message($scope);
});
const $await_content = /*@__PURE__*/ _await_content(0, "<em> </em>", "D ", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__setup = $await_content;
const $catch_content__$params = ($scope, err) => $catch_content__await_promise($scope, Promise.resolve(err?.message));
const $catch_content = _content$1("b0", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const(3, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

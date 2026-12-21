// tags/panel.marko
function boom(error) {
	throw error;
}
const $for_content__err_message__OR__item__script = _script("b3", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.c, $scope._.d);
});
const $for_content__err_message__OR__item = /*@__PURE__*/ _or_setup("b8", 3, $for_content__err_message__OR__item__script);
const $for_content__err_message = /*@__PURE__*/ _register("b7", /*@__PURE__*/ _for_closure(0, $for_content__err_message__OR__item, 7));
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed(0, "<em> </em>", "D ", $for_content__err_message, /* @__PURE__ */ _const(2, ($scope) => {
	_text($scope.a, $scope.c);
	$for_content__err_message__OR__item($scope);
}));
const $catch_content__setup = ($scope) => $catch_content__for($scope, [[1, 2]]);
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content__err_message = /*@__PURE__*/ _const(3, $for_content__err_message);
const $catch_content = _content$1("b2", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
const $try_content__input_error__OR__input_label = /*@__PURE__*/ _or_setup("b5", 1, ($scope) => _text($scope.a, $scope._.d ? boom($scope._.d) : $scope._.e));
const $try_content__input_label = /*@__PURE__*/ _closure_get_setup("b1", 6, $try_content__input_error__OR__input_label);
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const(4, $input_label__closure);

// template.marko
const $label = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(5, ($scope) => $input_label($scope.b, $scope.f)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$label($scope, $scope.f + "!");
}));

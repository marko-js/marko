// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $await_content__err_message = /*@__PURE__*/ _closure_get(13, ($scope) => _text($scope.a, $scope._.e), "a0");
const $await_content__setup = $await_content__err_message;
const $await_content__$params = ($scope, x) => _text($scope.b, x);
const $await_content = /*@__PURE__*/ _await_content(1, "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get(11, ($scope) => $catch_content__await_promise($scope, $scope._.h), "a1");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($await_content__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const(4, ($scope) => {
	_text($scope.a, $scope.e);
	$catch_content__err_message__closure($scope);
});
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content$1("a6", "<i> </i><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $try_content__input_fail__OR__input_label__OR__broken = /*@__PURE__*/ _or(1, ($scope) => _text($scope.a, $scope._.i ? boom("client") : $scope._.f ? boom($scope._.g) : "ok"), "a4", 2);
const $try_content__broken = /*@__PURE__*/ _closure_get(12, $try_content__input_fail__OR__input_label__OR__broken, "a5");
const $p = _fill_let("a8", 7, /* @__PURE__ */ _closure($catch_content__p));
const $broken = /*@__PURE__*/ _fill_let("a9", 8, /* @__PURE__ */ _closure($try_content__broken));
const $setup__script = _script("a7", ($scope) => _on($scope.a, "click", function() {
	$broken($scope, true);
}));

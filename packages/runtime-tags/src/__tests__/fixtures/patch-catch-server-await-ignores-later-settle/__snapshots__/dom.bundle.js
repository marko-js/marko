// template.marko
function dataFor(msg) {
	return msg === "L" ? Promise.resolve("l") : new Promise((resolve) => setTimeout(resolve, 10, "m"));
}
const $await_content__err_message = /*@__PURE__*/ _closure_get(7, ($scope) => _text($scope.a, $scope._.e), "a0");
const $await_content__setup = $await_content__err_message;
const $await_content__$params = ($scope, y) => _text($scope.b, y);
const $await_content = /*@__PURE__*/ _await_content(1, "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content__$params);
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($await_content__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const(4, ($scope) => {
	_text($scope.a, $scope.e);
	$catch_content__await_promise($scope, dataFor($scope.e));
	$catch_content__err_message__closure($scope);
});
const $catch_content__setup = $await_content;
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content$1("a4", "<i> </i><!><!>", "D l%", $catch_content__setup, $catch_content__$params);

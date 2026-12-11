// template.marko
const $await_content__err_message = /*@__PURE__*/ _closure_get(9, ($scope) => _text($scope.a, $scope._.e), "a0");
const $await_content__setup = $await_content__err_message;
const $await_content__$params = ($scope, y) => _text($scope.b, y);
const $await_content = /*@__PURE__*/ _await_content(1, "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(1, $await_content__$params);
const $catch_content__input_data = /*@__PURE__*/ _closure_get(6, ($scope) => $catch_content__await_promise($scope, $scope._.d), "a1", 0, "a6", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_data($scope);
	$await_content($scope);
};
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($await_content__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const(4, ($scope) => {
	_text($scope.a, $scope.e);
	$catch_content__err_message__closure($scope);
});
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content$1("a5", "<i> </i><!><!>", "D l%", $catch_content__setup, $catch_content__$params);

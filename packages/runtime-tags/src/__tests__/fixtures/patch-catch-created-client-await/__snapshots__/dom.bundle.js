// template.marko
const $await_content__err_message = /*@__PURE__*/ _closure_get_setup("a4", 9, ($scope) => _text($scope.b, $scope._.d));
const $await_content__setup = $await_content__err_message;
const $await_content__$params = ($scope, x) => _text($scope.a, x);
const $await_content = /*@__PURE__*/ _await_content(0, "<b><!> <!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get_setup("a3", 8, ($scope) => $catch_content__await_promise($scope, $scope._.f));
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content__err_message = /*@__PURE__*/ _const(3, /* @__PURE__ */ _closure($await_content__err_message));
const $catch_content = _content$1("a2", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
const $p = _fill("a5", /*@__PURE__*/ _let(5, /* @__PURE__ */ _closure($catch_content__p)));

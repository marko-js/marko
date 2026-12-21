// template.marko
const $await_content__$params = ($scope, value) => _text($scope.a, value);
const $catch_content2 = _content$1("a5", "inner caught");
const $placeholder_content = _content$1("a4", "loading");
const $await_content = /*@__PURE__*/ _await_content(0, "<em> </em>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $try_content2__err_message = /*@__PURE__*/ _closure_get_setup("a3", 7, ($scope) => $try_content2__await_promise($scope, resolveAfter($scope._.d)));
const $try_content2__setup = ($scope) => {
	$try_content2__err_message($scope);
	$await_content($scope);
};
const $catch_content__setup = /* @__PURE__ */ _try_resume("a8", 0, "<!><!><!>", "b%", $try_content2__setup, $placeholder_content, $catch_content2);
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content__err_message = /*@__PURE__*/ _const(3, /* @__PURE__ */ _closure($try_content2__err_message));
const $catch_content = _content$1("a2", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);

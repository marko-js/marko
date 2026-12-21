// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $catch_content2 = _content_resume("__tests__/template.marko/content#5", "inner caught");
const $placeholder_content = _content_resume("__tests__/template.marko/content#4", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content2__err_message = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/err_message#3", "err_message/7", ($scope) => $try_content2__await_promise($scope, resolveAfter($scope._.err_message)));
const $try_content2__setup = ($scope) => {
	$try_content2__err_message($scope);
	$await_content($scope);
};
const $catch_content__try = /*@__PURE__*/ _try_resume("__tests__/template.marko/shell#8", "#text/0", "<!><!><!>", "b%", $try_content2__setup, $placeholder_content, $catch_content2);
const $catch_content__setup = $catch_content__try;
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($try_content2__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const("err_message", $catch_content__err_message__closure);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
const $try_content__input_fail__OR__input_msg = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_fail+input_msg#7", 1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom($scope._.input_msg) : $scope._.input_msg));
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#0", "input_fail/5", $try_content__input_fail__OR__input_msg);
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_msg($scope);
};
const $try_content__input_msg = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_msg#1", "input_msg/6", $try_content__input_fail__OR__input_msg);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_fail($scope, input.fail);
	$input_msg($scope, input.msg);
};
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_msg__closure = /*@__PURE__*/ _closure($try_content__input_msg);
const $input_msg = /*@__PURE__*/ _const("input_msg", $input_msg__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

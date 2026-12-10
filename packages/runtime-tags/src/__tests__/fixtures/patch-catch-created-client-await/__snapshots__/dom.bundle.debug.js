// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $await_content__err_message = /*@__PURE__*/ _closure_get("err_message/9", ($scope) => _text($scope["#text/1"], $scope._.err_message), "__tests__/template.marko_3_err_message#2:3/subscribe");
const $await_content__setup = $await_content__err_message;
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b><!> <!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $catch_content__p = /*@__PURE__*/ _closure_get("p/8", ($scope) => $catch_content__await_promise($scope, $scope._.p), "__tests__/template.marko_2_p#0:5/subscribe");
const $catch_content__setup = ($scope) => {
	$catch_content__p($scope);
	$await_content($scope);
};
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($await_content__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const("err_message", $catch_content__err_message__closure);
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
const $try_content__input_fail__OR__input_msg = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom($scope._.input_msg) : $scope._.input_msg), "__tests__/template.marko_1_input_fail#0:3_input_msg#0:4/setup");
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/6", $try_content__input_fail__OR__input_msg, "__tests__/template.marko_1_input_fail#0:3/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_msg($scope);
};
const $try_content__input_msg = /*@__PURE__*/ _closure_get("input_msg/7", $try_content__input_fail__OR__input_msg, "__tests__/template.marko_1_input_msg#0:4/subscribe");
const $p__closure = /*@__PURE__*/ _closure($catch_content__p);
const $p = _fill_let_resume("__tests__/template.marko_0_p#5/fill", "p/5", $p__closure);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
function $setup($scope) {
	$p($scope, Promise.resolve("x"));
	$try($scope);
}
const $input = ($scope, input) => {
	$input_fail($scope, input.fail);
	$input_msg($scope, input.msg);
};
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_msg__closure = /*@__PURE__*/ _closure($try_content__input_msg);
const $input_msg = /*@__PURE__*/ _const("input_msg", $input_msg__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

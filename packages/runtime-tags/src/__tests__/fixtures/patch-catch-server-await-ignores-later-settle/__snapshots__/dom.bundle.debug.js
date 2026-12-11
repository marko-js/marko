// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
function dataFor(msg) {
	return msg === "L" ? Promise.resolve("l") : new Promise((resolve) => setTimeout(resolve, 10, "m"));
}
const $await_content__err_message = /*@__PURE__*/ _closure_get("err_message/7", ($scope) => _text($scope["#text/0"], $scope._.err_message), "__tests__/template.marko_3_err_message#2:4/subscribe");
const $await_content__setup = $await_content__err_message;
const $await_content__$params = ($scope, y) => _text($scope["#text/1"], y);
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($await_content__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const("err_message", ($scope) => {
	_text($scope["#text/0"], $scope.err_message);
	$catch_content__await_promise($scope, dataFor($scope.err_message));
	$catch_content__err_message__closure($scope);
});
const $catch_content__setup = $await_content;
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<i> </i><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $try_content__input_fail__OR__input_label = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom($scope._.input_label) : "ok"), "__tests__/template.marko_1_input_fail#0:3_input_label#0:4/setup");
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/5", $try_content__input_fail__OR__input_label, "__tests__/template.marko_1_input_fail#0:3/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_label($scope);
};
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/6", $try_content__input_fail__OR__input_label, "__tests__/template.marko_1_input_label#0:4/subscribe");
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_fail($scope, input.fail);
	$input_label($scope, input.label);
};
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

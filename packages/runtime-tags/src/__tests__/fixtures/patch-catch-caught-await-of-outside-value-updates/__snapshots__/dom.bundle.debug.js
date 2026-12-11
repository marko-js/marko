// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $await_content__err_message = /*@__PURE__*/ _closure_get("err_message/9", ($scope) => _text($scope["#text/0"], $scope._.err_message), "__tests__/template.marko_3_err_message#1:4/subscribe");
const $await_content__setup = $await_content__err_message;
const $await_content__$params = ($scope, y) => _text($scope["#text/1"], y);
const $try_content__input_fail__OR__input_label = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom($scope._.input_label) : "ok"), "__tests__/template.marko_2_input_fail#0:4_input_label#0:5/setup");
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/7", $try_content__input_fail__OR__input_label, "__tests__/template.marko_2_input_fail#0:4/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_label($scope);
};
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/8", $try_content__input_fail__OR__input_label, "__tests__/template.marko_2_input_label#0:5/subscribe");
const $await_content = /*@__PURE__*/ _await_content("#text/1", "<b><!>:<!></b>", "D%c%", $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $catch_content__input_data = /*@__PURE__*/ _closure_get("input_data/6", ($scope) => $catch_content__await_promise($scope, $scope._.input_data), "__tests__/template.marko_1_input_data#0:3/subscribe", 0, "__tests__/template.marko_0_input_data#3/subscribers", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_data($scope);
	$await_content($scope);
};
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($await_content__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const("err_message", ($scope) => {
	_text($scope["#text/0"], $scope.err_message);
	$catch_content__err_message__closure($scope);
});
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<i> </i><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_data($scope, input.data);
	$input_fail($scope, input.fail);
	$input_label($scope, input.label);
};
const $input_data__closure = /*@__PURE__*/ _closure($catch_content__input_data);
const $input_data = /*@__PURE__*/ _const("input_data", $input_data__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

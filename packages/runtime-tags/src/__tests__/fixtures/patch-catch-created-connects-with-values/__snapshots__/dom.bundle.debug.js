// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__input_fail__OR__input_message = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom($scope._.input_message) : "ok"), "__tests__/template.marko_1_input_fail#0:3_input_message#0:4/setup");
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/5", $try_content__input_fail__OR__input_message, "__tests__/template.marko_1_input_fail#0:3/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_message($scope);
};
const $try_content__input_message = /*@__PURE__*/ _closure_get("input_message/6", $try_content__input_fail__OR__input_message, "__tests__/template.marko_1_input_message#0:4/subscribe");
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_fail($scope, input.fail);
	$input_message($scope, input.message);
};
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
const $input_message__closure = /*@__PURE__*/ _closure($try_content__input_message);
const $input_message = /*@__PURE__*/ _const("input_message", $input_message__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

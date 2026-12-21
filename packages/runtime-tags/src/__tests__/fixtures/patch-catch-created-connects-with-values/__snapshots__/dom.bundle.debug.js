// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(message) {
	throw new Error(message);
}
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__input_fail__OR__input_message = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_fail+input_message#4", 1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom($scope._.input_message) : "ok"));
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#0", "input_fail/5", $try_content__input_fail__OR__input_message);
const $try_content__setup = ($scope) => {
	$try_content__input_fail($scope);
	$try_content__input_message($scope);
};
const $try_content__input_message = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_message#1", "input_message/6", $try_content__input_fail__OR__input_message);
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

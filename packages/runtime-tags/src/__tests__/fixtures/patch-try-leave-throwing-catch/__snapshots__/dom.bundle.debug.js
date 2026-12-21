// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function required(value) {
	if (!value) throw new Error("missing");
	return value;
}
const $catch_content2 = _content_resume("__tests__/template.marko/content#3", "unavailable");
const $try_content2__input_result = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_result#2", "input_result/6", ($scope) => _text($scope["#text/0"], required($scope._._.input_result)), ($scope) => $scope._._);
const $try_content2__setup = $try_content2__input_result;
const $catch_content__input_message = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_message#1", "input_message/5", ($scope) => _text($scope["#text/0"], required($scope._._.input_message)), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_message#5", 0);
const $catch_content__setup = $catch_content__input_message;
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<p> </p>", "D ", $catch_content__setup);
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<em> </em>", "D ", $try_content2__setup, 0, $catch_content);
const $try_content__setup = $try_content__try;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content2);
const $setup = $try;
const $input = ($scope, input) => {
	$input_message($scope, input.message);
	$input_result($scope, input.result);
};
const $input_message__closure = /*@__PURE__*/ _closure($catch_content__input_message);
const $input_message = /*@__PURE__*/ _const("input_message", $input_message__closure);
const $input_result__closure = /*@__PURE__*/ _closure($try_content2__input_result);
const $input_result = /*@__PURE__*/ _const("input_result", $input_result__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $await_content2__$params = ($scope, value) => _text($scope["#text/0"], value);
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $catch_content__$params = ($scope, error) => _text($scope["#text/0"], error?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<p> </p>", "D ", 0, $catch_content__$params);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_first = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_first#0", "input_first/5", ($scope) => $try_content__await_promise($scope, $scope._.input_first));
const $try_content__setup = ($scope) => {
	$try_content__input_first($scope);
	$try_content__input_second($scope);
	$await_content($scope);
	$await_content2($scope);
};
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<strong> </strong>", "D ");
const $try_content__await_promise2 = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $try_content__input_second = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_second#1", "input_second/6", ($scope) => $try_content__await_promise2($scope, $scope._.input_second));
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_first($scope, input.first);
	$input_second($scope, input.second);
};
const $input_first__closure = /*@__PURE__*/ _closure($try_content__input_first);
const $input_first = /*@__PURE__*/ _const("input_first", $input_first__closure);
const $input_second__closure = /*@__PURE__*/ _closure($try_content__input_second);
const $input_second = /*@__PURE__*/ _const("input_second", $input_second__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

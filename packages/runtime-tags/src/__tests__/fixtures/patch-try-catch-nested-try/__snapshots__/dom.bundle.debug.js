// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $catch_content2 = _content_resume("__tests__/template.marko/content#3", "<span>inner</span>");
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#2", "<span> </span>", "D ", 0, $catch_content__$params);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<strong> </strong>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content2__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#1", "input_promise/5", ($scope) => $try_content2__await_promise($scope, $scope._._.input_promise), ($scope) => $scope._._);
const $try_content2__setup = ($scope) => {
	$try_content2__input_promise($scope);
	$await_content($scope);
};
const $try_content__checked = ($scope, checked) => _text($scope["#text/0"], checked);
const $try_content__input = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input#0", "input/4", ($scope) => $try_content__checked($scope, $scope._.input.check()));
const $try_content__try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content2);
const $try_content__setup = ($scope) => {
	$try_content__input($scope);
	$try_content__try($scope);
};
const $try = /*@__PURE__*/ _try("#text/0", "<em> </em><!><!>", "D l%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input__closure = /*@__PURE__*/ _closure($try_content__input);
const $input = /*@__PURE__*/ _const("input", ($scope) => {
	$input_promise($scope, $scope.input.promise);
	$input__closure($scope);
});
const $input_promise__closure = /*@__PURE__*/ _closure($try_content2__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D%l", $setup, $input);

// tags/wrap.marko
const $template$1 = "<section><!></section>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "D%l", 0, $input$1);

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $await_content2__$params = ($scope, value) => _text($scope["#text/0"], value);
const $catch_content__$params = ($scope, error) => _text($scope["#text/0"], error?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#3", "<p> </p>", "D ", 0, $catch_content__$params);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<em> </em>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#2", "input_promise/6", ($scope) => $try_content__await_promise($scope, $scope._._._.input_promise), ($scope) => $scope._._._);
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content2($scope);
};
const $await_content__try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__$params = ($scope, page) => _text($scope["#text/0"], page);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<h2> </h2><!><!>", "D l%", $await_content__setup);
const $wrap_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $wrap_content__input_page = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_page#1", "input_page/5", ($scope) => $wrap_content__await_promise($scope, $scope._.input_page));
const $wrap_content__setup = ($scope) => {
	$wrap_content__input_page($scope);
	$await_content($scope);
};
const $wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#0", "<!><!><!>", "b%", $wrap_content__setup);
function $setup($scope) {
	$input_content_direct($scope["#childScope/0"], $wrap_content($scope));
}
const $input = ($scope, input) => {
	$input_page($scope, input.page);
	$input_promise($scope, input.promise);
};
const $input_page__closure = /*@__PURE__*/ _closure($wrap_content__input_page);
const $input_page = /*@__PURE__*/ _const("input_page", $input_page__closure);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

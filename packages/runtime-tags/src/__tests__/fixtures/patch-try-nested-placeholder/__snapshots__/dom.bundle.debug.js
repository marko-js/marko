// template.marko
const $template = "<main><!></main>";
const $walks = "D%l";
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#3", "<em> </em>", "D ", 0, $catch_content__$params);
const $try_content2__value = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/value#2", "value/5", ($scope) => _text($scope["#text/0"], $scope._.value));
const $try_content2__setup = $try_content2__value;
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<span> </span>", "D ", $try_content2__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__value__closure = /*@__PURE__*/ _closure($try_content2__value);
const $await_content__value = /*@__PURE__*/ _const("value", $await_content__value__closure);
const $await_content__$params = $await_content__value;
const $placeholder_content = _content_resume("__tests__/template.marko/content#1", "loading");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#0", "input_promise/4", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
const $input = ($scope, input) => $input_promise($scope, input.promise);
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D%l", $setup, $input);

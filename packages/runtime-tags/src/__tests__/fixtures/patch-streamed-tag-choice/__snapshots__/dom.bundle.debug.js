// tags/label.marko
const $template$2 = "<p> </p>";
const $walks$2 = "D l";
const $setup$2 = ($_) => {};
const $input_value = ($scope, input_value) => _text($scope["#text/0"], input_value);
const $input$1 = ($scope, input) => $input_value($scope, input.value);
var label_default = /*@__PURE__*/ _template("__tests__/tags/label.marko", $template$2, "D l", 0, $input$1);

// tags/empty.marko
const $template$1 = "<b>empty</b>";
const $walks$1 = "b";
const $setup$1 = ($_) => {};
var empty_default = /*@__PURE__*/ _template("__tests__/tags/empty.marko", $template$1, "b");

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "loading");
const $await_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $await_content__input_show__OR__message = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_show+message#6", 3, ($scope) => $await_content__dynamicTag($scope, $scope._._.input_show ? label_default : empty_default, ($_) => ({ value: $scope.message })));
const $await_content__input_show = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_show#1", "input_show/8", $await_content__input_show__OR__message, ($scope) => $scope._._);
const $await_content__setup = $await_content__input_show;
const $await_content__message = /*@__PURE__*/ _const("message", $await_content__input_show__OR__message);
const $await_content__$params = $await_content__message;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_message = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_message#0", "input_message/9", ($scope) => $try_content__await_promise($scope, $scope._.input_message));
const $try_content__setup = ($scope) => {
	$try_content__input_message($scope);
	$await_content($scope);
};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_show__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_show+input_title#3", 6, ($scope) => $dynamicTag($scope, $scope.input_show ? label_default : empty_default, ($_) => ({ value: $scope.input_title })));
const $input_show__closure = /*@__PURE__*/ _closure($await_content__input_show);
const $input_show = /*@__PURE__*/ _const("input_show", ($scope) => {
	$input_show__OR__input_title($scope);
	$input_show__closure($scope);
});
const $input_title = /*@__PURE__*/ _const("input_title", $input_show__OR__input_title);
const $try = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_title($scope, input.title);
	$input_message($scope, input.message);
};
const $input_message__closure = /*@__PURE__*/ _closure($try_content__input_message);
const $input_message = /*@__PURE__*/ _const("input_message", $input_message__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

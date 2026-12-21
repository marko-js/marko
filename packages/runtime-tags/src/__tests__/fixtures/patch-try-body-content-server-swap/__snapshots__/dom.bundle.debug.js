// tags/wrapper.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom() {
	throw new Error("SHOWN_message");
}
const $try_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $try_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrapper.marko/subscribe/input_content#2", "input_content/5", ($scope) => $try_content__dynamicTag($scope, $scope._.input_content));
const $try_content__setup = ($scope) => {
	$try_content__input_content($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrapper.marko/subscribe/input_fail#3", "input_fail/6", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom() : "ok"));
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $catch_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/wrapper.marko/subscribe/input_content#1", "input_content/5", ($scope) => $catch_content__dynamicTag($scope, $scope._.input_content), 0, "__tests__/tags/wrapper.marko/subscribers/input_content#4", 0);
const $catch_content__setup = $catch_content__input_content;
const $catch_content = _content_resume("__tests__/tags/wrapper.marko/content#0", "<!><!><!>", "b%", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p><!><!>", "D l%", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_fail($scope, input.fail);
};
const $input_content__closure = /*@__PURE__*/ _closure($catch_content__input_content, $try_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var wrapper_default = /*@__PURE__*/ _template("__tests__/tags/wrapper.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button> </button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l/${_w0}&b`)("b%c");
const $B_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#4", "input_label/11", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#7", 1);
const $B_content__setup = $B_content__input_label;
const $B_content = _content_resume("__tests__/template.marko/content#3", "<i>B <!></i>", "Db%", $B_content__setup);
const $A_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#2", "input_label/11", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#7", 0);
const $A_content__setup = $A_content__input_label;
const $A_content = _content_resume("__tests__/template.marko/content#1", "<em>A <!></em>", "Db%", $A_content__setup);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#5", /*@__PURE__*/ _fill_let("count/7", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	$input_fail($scope["#childScope/2"], $scope.count > 1);
}));
const $input_alt__OR__A__OR__B = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_alt+A+B#6", 10, ($scope) => $input_content($scope["#childScope/2"], $scope.input_alt ? $scope.A : $scope.B), 2);
const $A = /*@__PURE__*/ _const("A", $input_alt__OR__A__OR__B);
const $B = /*@__PURE__*/ _const("B", $input_alt__OR__A__OR__B);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/2"]);
	$count($scope, 0);
	$A($scope, { content: $A_content($scope) });
	$B($scope, { content: $B_content($scope) });
	$setup__script($scope);
}
const $input_alt = /*@__PURE__*/ _const("input_alt", $input_alt__OR__A__OR__B);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_alt($scope, input.alt);
};
const $input_label__closure = /*@__PURE__*/ _closure($A_content__input_label, $B_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

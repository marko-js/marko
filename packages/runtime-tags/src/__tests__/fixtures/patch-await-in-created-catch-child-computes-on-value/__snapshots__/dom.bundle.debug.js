// tags/card.marko
const $template$1 = "<span> </span><b> </b>";
const $walks$1 = "D lD l";
const $setup$1 = ($_) => {};
const $input_v_name = ($scope, input_v_name) => _text($scope["#text/0"], input_v_name.toUpperCase());
const $input_label$1 = ($scope, input_label) => _text($scope["#text/1"], input_label);
const $input$1 = ($scope, input) => {
	$input_v($scope, input.v);
	$input_label$1($scope, input.label);
};
const $input_v = ($scope, input_v) => $input_v_name($scope, input_v?.name);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, $walks$1, 0, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom(msg) {
	throw new Error(msg);
}
const $try_content__input_label__OR__input_fail = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+input_fail#9", 1, ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom($scope._.input_label) : $scope._.input_label));
const $try_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/7", $try_content__input_label__OR__input_fail);
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_fail($scope);
};
const $try_content__input_fail = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_fail#4", "input_fail/8", $try_content__input_label__OR__input_fail);
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#2", "input_label/7", ($scope) => $input_label$1($scope["#childScope/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#7", 0);
const $await_content__setup = $await_content__input_label;
const $await_content__$params = ($scope, x) => $input_v($scope["#childScope/0"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/1", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $await_content__setup);
const $catch_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content__$params);
const $catch_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#1", "input_promise/6", ($scope) => $catch_content__await_promise($scope, $scope._.input_promise), 0, "__tests__/template.marko/subscribers/input_promise#5", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_promise($scope);
	$await_content($scope);
};
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#0", "<i> </i><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label($scope, input.label);
	$input_fail($scope, input.fail);
};
const $input_promise__closure = /*@__PURE__*/ _closure($catch_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label, $try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

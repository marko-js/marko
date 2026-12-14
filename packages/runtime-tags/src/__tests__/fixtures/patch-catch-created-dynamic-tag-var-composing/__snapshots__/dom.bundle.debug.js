// tags/label-suffix.marko
const $template$3 = "<u> </u>";
const $walks$3 = "D l";
const $setup$3 = ($_) => {};
const $input_label$3 = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input$3 = ($scope, input) => $input_label$3($scope, input.label);
var label_suffix_default = /*@__PURE__*/ _template("__tests__/tags/label-suffix.marko", $template$3, "D l", 0, $input$3);

// tags/huge-label.marko
const $template$2 = /*@__PURE__*/ ((_w0) => `<em> </em>${_w0}`)($template$3);
const $walks$2 = /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)("D l");
const $setup$2 = ($_) => {};
const $input_label$2 = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/0"], $scope.input_label);
	$input_label$3($scope["#childScope/1"], $scope.input_label);
	_return($scope, $scope.input_label + "!");
});
const $input$2 = ($scope, input) => $input_label$2($scope, input.label);
var huge_label_default = /*@__PURE__*/ _template("__tests__/tags/huge-label.marko", $template$2, $walks$2, 0, /*@__PURE__*/ _debug_return_setup($input$2));

// tags/tiny-label.marko
const $template$1 = "<b> </b>";
const $walks$1 = "D l";
const $setup$1 = ($_) => {};
const $input_label$1 = /*@__PURE__*/ _const("input_label", ($scope) => {
	_text($scope["#text/0"], $scope.input_label);
	_return($scope, $scope.input_label + "?");
});
const $input$1 = ($scope, input) => $input_label$1($scope, input.label);
var tiny_label_default = /*@__PURE__*/ _template("__tests__/tags/tiny-label.marko", $template$1, "D l", 0, /*@__PURE__*/ _debug_return_setup($input$1));

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function boom() {
	throw new Error("SHOWN_message");
}
const $try_content__input_fail = /*@__PURE__*/ _closure_get("input_fail/8", ($scope) => _text($scope["#text/0"], $scope._.input_fail ? boom() : "ok"), "__tests__/template.marko_2_input_fail#0:5/subscribe");
const $try_content__setup = $try_content__input_fail;
const $catch_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", 0, ($_) => $catch_content__v);
const $catch_content__input_big__OR__input_label = /*@__PURE__*/ _or(4, ($scope) => $catch_content__dynamicTag($scope, $scope._.input_big ? huge_label_default : tiny_label_default, ($_) => ({ label: $scope._.input_label })), "__tests__/template.marko_1_input_big#0:3_input_label#0:4/setup");
const $catch_content__input_big = /*@__PURE__*/ _closure_get("input_big/6", $catch_content__input_big__OR__input_label, "__tests__/template.marko_1_input_big#0:3/subscribe", 0, "__tests__/template.marko_0_input_big#3/subscribers", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_big($scope);
	$catch_content__input_label($scope);
};
const $catch_content__input_label = /*@__PURE__*/ _closure_get("input_label/7", $catch_content__input_big__OR__input_label, "__tests__/template.marko_1_input_label#0:4/subscribe", 0, "__tests__/template.marko_0_input_label#4/subscribers", 0);
const $catch_content__v = _fill_var_resume("__tests__/template.marko_1_v#8/var", ($scope, v) => _text($scope["#text/3"], v));
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko_1*content", "<b> </b><!><i> </i>", "D l1bD ", $catch_content__setup, $catch_content__$params);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => {
	$input_big($scope, input.big);
	$input_label($scope, input.label);
	$input_fail($scope, input.fail);
};
const $input_big__closure = /*@__PURE__*/ _closure($catch_content__input_big);
const $input_big = /*@__PURE__*/ _const("input_big", $input_big__closure);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_fail__closure = /*@__PURE__*/ _closure($try_content__input_fail);
const $input_fail = /*@__PURE__*/ _const("input_fail", $input_fail__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

// tags/my-tag.marko
const $template$2 = "<button class=inc> </button><em> </em>";
const $walks$2 = " D lD l";
const $input_v__OR__n__script = _script_patch("__tests__/tags/my-tag.marko_0_input_v#5_n#6 input_v", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.n, $scope.input_v);
});
const $input_v__OR__n = /*@__PURE__*/ _or(7, $input_v__OR__n__script, "__tests__/tags/my-tag.marko_0_input_v#5_n#6/setup");
const $n = /*@__PURE__*/ _fill_let("__tests__/tags/my-tag.marko_0_n#6/fill", "n/6", ($scope) => {
	_text($scope["#text/1"], $scope.n);
	$input_v__OR__n($scope);
});
const $setup__script$1 = _script("__tests__/tags/my-tag.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup$2($scope) {
	$n($scope, 0);
	$setup__script$1($scope);
}
const $input_v = /*@__PURE__*/ _const("input_v", ($scope) => {
	_text($scope["#text/2"], $scope.input_v);
	$input_v__OR__n($scope);
});
const $input$2 = ($scope, input) => $input_v($scope, input.v);
var my_tag_default = /*@__PURE__*/ _template("__tests__/tags/my-tag.marko", $template$2, $walks$2, $setup$2, $input$2);

// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(message) {
	throw new Error(message);
}
const $try_content__input_error = /*@__PURE__*/ _closure_get("input_error/6", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"), "__tests__/tags/panel.marko_2_input_error#0:4/subscribe");
const $try_content__setup = $try_content__input_error;
const $catch_content__input_label = /*@__PURE__*/ _closure_get("input_label/5", ($scope) => $input_v($scope["#childScope/0"], $scope._.input_label), "__tests__/tags/panel.marko_1_input_label#0:3/subscribe", 0, "__tests__/tags/panel.marko_0_input_label#3/subscribers", 0);
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$setup$2($scope["#childScope/0"]);
};
const $catch_content = _content_resume("__tests__/tags/panel.marko_1*content", $template$2, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$2), $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_label($scope, input.label);
	$input_error$1($scope, input.error);
};
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error$1 = /*@__PURE__*/ _const("input_error", $input_error__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $label = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_label#5/fill", "label/5", ($scope) => $input_label($scope["#childScope/1"], $scope.label));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$label($scope, $scope.label + "!");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$label($scope, "label");
	$setup__script($scope);
}
const $input_error = ($scope, input_error) => $input_error$1($scope["#childScope/1"], input_error);
const $input = ($scope, input) => $input_error($scope, input.error);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/panel.marko
const $Message_content__walks = "D l";
const $Message_content__template = "<em> </em>";
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_error#4", "input_error/6", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $Message_content__input_label__OR__text__script = _script_patch(_filled_id("__tests__/tags/panel.marko/effect/input_label+text#2 ^^input_label text"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.text, $scope._._.input_label);
});
const $Message_content__input_label__OR__text = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/input_label+text#6", 4, $Message_content__input_label__OR__text__script);
const $Message_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_label#3", "input_label/5", $Message_content__input_label__OR__text, ($scope) => $scope._._, "__tests__/tags/panel.marko/subscribers/input_label#5", 0);
const $Message_content__setup = $Message_content__input_label;
const $Message_content__text = /*@__PURE__*/ _const("text", ($scope) => {
	_text($scope["#text/0"], $scope.text);
	$Message_content__input_label__OR__text($scope);
});
const $Message_content__$params = ($scope, $params3) => $Message_content__$temp($scope, $params3[0]);
const $Message_content__$temp = ($scope, $temp) => $Message_content__text($scope, $temp.text);
const $catch_content__setup = ($scope) => {
	$scope["#childScope/0"]._ = $scope;
	$Message_content__setup($scope["#childScope/0"]);
};
const $catch_content__$params = ($scope, err) => $Message_content__text($scope["#childScope/0"], err?.message);
const $catch_content = _content_resume("__tests__/tags/panel.marko/content#0", $Message_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Message_content__walks), $catch_content__setup, $catch_content__$params);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_label($scope, input.label);
	$input_error$1($scope, input.error);
};
const $input_label__closure = /*@__PURE__*/ _closure($Message_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error$1 = /*@__PURE__*/ _const("input_error", $input_error__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $label = /*@__PURE__*/ _fill("__tests__/template.marko/fill/label#1", /*@__PURE__*/ _fill_let("label/5", ($scope) => $input_label($scope["#childScope/1"], $scope.label)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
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

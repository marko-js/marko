// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_error#4", "input_error/6", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $catch_content__text__script = _script("__tests__/tags/panel.marko/effect/text#1", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.text);
});
const $catch_content__text = /*@__PURE__*/ _const("text", ($scope) => {
	_text($scope["#text/1"], $scope.text);
	$catch_content__text__script($scope);
});
const $catch_content__input_label__OR__count = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/input_label+count#7", 3, ($scope) => $catch_content__text($scope, `${$scope._.input_label}: ${$scope.count}`));
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_label#3", "input_label/5", $catch_content__input_label__OR__count, 0, "__tests__/tags/panel.marko/subscribers/input_label#6", 0);
const $catch_content__count = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/count#5", /*@__PURE__*/ _fill_let("count/2", $catch_content__input_label__OR__count));
const $catch_content__setup__script = _script("__tests__/tags/panel.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$catch_content__count($scope, +$scope.count + 1);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__count($scope, 0);
	$catch_content__setup__script($scope);
};
const $catch_content = _content_resume("__tests__/tags/panel.marko/content#0", "<button class=count> </button>", " D ", $catch_content__setup);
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

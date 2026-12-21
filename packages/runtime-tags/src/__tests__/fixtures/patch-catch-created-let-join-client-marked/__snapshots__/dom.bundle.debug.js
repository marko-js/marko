// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $try_content__input_label__OR__input_error = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/input_label+input_error#10", 1, ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : $scope._.input_label));
const $try_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_label#4", "input_label/5", $try_content__input_label__OR__input_error);
const $try_content__setup = ($scope) => {
	$try_content__input_label($scope);
	$try_content__input_error($scope);
};
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_error#5", "input_error/6", $try_content__input_label__OR__input_error);
const $catch_content__input_label__OR__n__script = _script_patch(_filled_id("__tests__/tags/panel.marko/effect/input_label+n#1 ^input_label"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope._.input_label + $scope.n);
});
const $catch_content__input_label__OR__n = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/input_label+n#8", 3, ($scope) => {
	_text($scope["#text/1"], $scope._.input_label + $scope.n);
	$catch_content__input_label__OR__n__script($scope);
});
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_label#3", "input_label/5", $catch_content__input_label__OR__n, 0, "__tests__/tags/panel.marko/subscribers/input_label#7", 0);
const $catch_content__n = /*@__PURE__*/ _fill("__tests__/tags/panel.marko/fill/n#6", /*@__PURE__*/ _fill_let("n/2", $catch_content__input_label__OR__n));
const $catch_content__setup__script = _script("__tests__/tags/panel.marko/effect#2", ($scope) => _on($scope["#button/0"], "click", function() {
	$catch_content__n($scope, +$scope.n + 1);
}));
const $catch_content__setup = ($scope) => {
	$catch_content__input_label($scope);
	$catch_content__n($scope, 0);
	$catch_content__setup__script($scope);
};
const $catch_content = _content_resume("__tests__/tags/panel.marko/content#0", "<button class=inc> </button>", " D ", $catch_content__setup);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_label($scope, input.label);
	$input_error$1($scope, input.error);
};
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label, $try_content__input_label);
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

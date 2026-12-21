// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $placeholder_content = _content_resume("__tests__/tags/panel.marko/content#6", "loading");
const $try_content2__input_error__OR__value = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/input_error+value#11", 1, ($scope) => _text($scope["#text/0"], $scope._._._.input_error ? boom($scope._._._.input_error) : $scope._.value));
const $try_content2__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_error#4", "input_error/8", $try_content2__input_error__OR__value, ($scope) => $scope._._._);
const $try_content2__setup = ($scope) => {
	$try_content2__input_error($scope);
	$try_content2__value($scope);
};
const $try_content2__value = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/value#5", "value/9", $try_content2__input_error__OR__value);
const $catch_content__input_label__script = _script_patch(_filled_id("__tests__/tags/panel.marko/effect/input_label#2 ^^^input_label"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope._._._.input_label);
});
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_label#3", "input_label/7", ($scope) => {
	_text($scope["#text/0"], $scope._._._.input_label);
	$catch_content__input_label__script($scope);
}, ($scope) => $scope._._._, "__tests__/tags/panel.marko/subscribers/input_label#9", 0);
const $catch_content__setup = $catch_content__input_label;
const $catch_content = _content_resume("__tests__/tags/panel.marko/content#1", "<em> </em>", "D ", $catch_content__setup);
const $await_content__try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content2__setup, 0, $catch_content);
const $await_content__setup = $await_content__try;
const $await_content__value__closure = /*@__PURE__*/ _closure($try_content2__value);
const $await_content__value = /*@__PURE__*/ _const("value", $await_content__value__closure);
const $await_content__$params = $await_content__value;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<!><!><!>", "b%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_promise#0", "input_promise/6", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_label($scope, input.label);
	$input_error$1($scope, input.error);
};
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise$1 = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
const $input_label__closure = /*@__PURE__*/ _closure($catch_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_error__closure = /*@__PURE__*/ _closure($try_content2__input_error);
const $input_error$1 = /*@__PURE__*/ _const("input_error", $input_error__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $label = /*@__PURE__*/ _fill("__tests__/template.marko/fill/label#1", /*@__PURE__*/ _fill_let("label/6", ($scope) => $input_label($scope["#childScope/1"], $scope.label)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$label($scope, $scope.label + "!");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/1"]);
	$label($scope, "label");
	$setup__script($scope);
}
const $input_error = ($scope, input_error) => $input_error$1($scope["#childScope/1"], input_error);
const $input_promise = ($scope, input_promise) => $input_promise$1($scope["#childScope/1"], input_promise);
const $input = ($scope, input) => {
	$input_error($scope, input.error);
	$input_promise($scope, input.promise);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

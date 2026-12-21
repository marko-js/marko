// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom$1(error) {
	throw error;
}
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_error#3", "input_error/6", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom$1($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $catch_content__input_label__script = _script_patch(_filled_id("__tests__/tags/panel.marko/effect/input_label#1 ^input_label"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope._.input_label);
});
const $catch_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_label#2", "input_label/5", ($scope) => {
	_text($scope["#text/0"], $scope._.input_label);
	$catch_content__input_label__script($scope);
}, 0, "__tests__/tags/panel.marko/subscribers/input_label#4", 0);
const $catch_content__setup = $catch_content__input_label;
const $catch_content = _content_resume("__tests__/tags/panel.marko/content#0", "<em> </em>", "D ", $catch_content__setup);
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
const $template = /*@__PURE__*/ ((_w0) => `<button class=rename>rename</button><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b%b/${_w0}&b`)("b%c");
function boom(message) {
	throw new Error(message);
}
const $if_content2__setup = ($scope) => _text($scope["#text/0"], boom("client"));
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content2__setup);
const $if_content__open = _fill_resume("__tests__/template.marko/fill/open#3", /*@__PURE__*/ _fill_let("open/1", ($scope) => $if_content__if($scope, $scope.open ? 0 : 1)));
const $if_content__setup = ($scope) => $if_content__open($scope, true);
const $label = /*@__PURE__*/ _fill("__tests__/template.marko/fill/label#1", /*@__PURE__*/ _fill_let("label/7", ($scope) => $input_label($scope["#childScope/2"], $scope.label)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$label($scope, $scope.label + "!");
}));
function $setup($scope) {
	$setup$1($scope["#childScope/2"]);
	$label($scope, "label");
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $input_fail = ($scope, input_fail) => $if($scope, input_fail ? 0 : 1);
const $input_error = ($scope, input_error) => $input_error$1($scope["#childScope/2"], input_error);
const $input = ($scope, input) => {
	$input_fail($scope, input.fail);
	$input_error($scope, input.error);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $for_content__err_message__OR__item__script = _script("__tests__/tags/panel.marko_3_err_message#2:3_item#2", ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.item, $scope._.err_message);
});
const $for_content__err_message__OR__item = /*@__PURE__*/ _or(3, $for_content__err_message__OR__item__script, "__tests__/tags/panel.marko_3_err_message#2:3_item#2/setup");
const $for_content__err_message = /*@__PURE__*/ _for_closure("#text/0", $for_content__err_message__OR__item, "__tests__/tags/panel.marko_3_err_message#2:3/setup", 7);
const $for_content__setup = $for_content__err_message;
const $for_content__item = /*@__PURE__*/ _const("item", ($scope) => {
	_text($scope["#text/0"], $scope.item);
	$for_content__err_message__OR__item($scope);
});
const $for_content__$params = $for_content__item;
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<em> </em>", "D ", $for_content__setup, $for_content__$params);
const $catch_content__setup = ($scope) => $catch_content__for($scope, [[1, 2]]);
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content__err_message = /*@__PURE__*/ _const("err_message", $for_content__err_message);
const $catch_content = _content_resume("__tests__/tags/panel.marko_2*content", "<!><!><!>", "b%", $catch_content__setup, $catch_content__$params);
const $try_content__input_error__OR__input_label = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : $scope._.input_label), "__tests__/tags/panel.marko_1_input_error#0:3_input_label#0:4/setup");
const $try_content__input_error = /*@__PURE__*/ _closure_get("input_error/5", $try_content__input_error__OR__input_label, "__tests__/tags/panel.marko_1_input_error#0:3/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_error($scope);
	$try_content__input_label($scope);
};
const $try_content__input_label = /*@__PURE__*/ _closure_get("input_label/6", $try_content__input_error__OR__input_label, "__tests__/tags/panel.marko_1_input_label#0:4/subscribe");
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_error$1($scope, input.error);
	$input_label($scope, input.label);
};
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
const $input_error$1 = /*@__PURE__*/ _const("input_error", $input_error__closure);
const $input_label__closure = /*@__PURE__*/ _closure($try_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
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

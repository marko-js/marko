// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
function boom(error) {
	throw error;
}
const $try_content__input_error = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_error#4", "input_error/8", ($scope) => _text($scope["#text/0"], $scope._.input_error ? boom($scope._.input_error) : "ok"));
const $try_content__setup = $try_content__input_error;
const $for_content__input_label__OR__item__script = _script_patch(_filled_id("__tests__/tags/panel.marko/effect/input_label+item#2 ^^input_label item"), ($scope) => {
	globalThis.effectRuns = (globalThis.effectRuns || 0) + 1;
	console.log("effect", $scope.item, $scope._._.input_label);
});
const $for_content__input_label__OR__item = /*@__PURE__*/ _or_setup("__tests__/tags/panel.marko/setup/input_label+item#8", 3, $for_content__input_label__OR__item__script);
const $for_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_label#3", "input_label/7", $for_content__input_label__OR__item, ($scope) => $scope._._, "__tests__/tags/panel.marko/subscribers/input_label#7", 0);
const $for_content__setup = $for_content__input_label;
const $for_content__item = /*@__PURE__*/ _const("item", ($scope) => {
	_text($scope["#text/0"], $scope.item);
	$for_content__input_label__OR__item($scope);
});
const $for_content__$params = $for_content__item;
const $catch_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<em> </em>", "D ", $for_content__setup, $for_content__$params);
const $catch_content__input_items = /*@__PURE__*/ _closure_get_setup("__tests__/tags/panel.marko/subscribe/input_items#1", "input_items/6", ($scope) => $catch_content__for($scope, [$scope._.input_items]), 0, "__tests__/tags/panel.marko/subscribers/input_items#5", 0);
const $catch_content__setup = $catch_content__input_items;
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/tags/panel.marko/content#0", "<b> </b><!><!>", "D l%", $catch_content__setup, $catch_content__$params);
const $try = /*@__PURE__*/ _try("#text/0", "<p> </p>", "D ", $try_content__setup, 0, $catch_content);
const $setup$1 = $try;
const $input$1 = ($scope, input) => {
	$input_items$1($scope, input.items);
	$input_label($scope, input.label);
	$input_error$1($scope, input.error);
};
const $input_items__closure = /*@__PURE__*/ _closure($catch_content__input_items);
const $input_items$1 = /*@__PURE__*/ _const("input_items", $input_items__closure);
const $input_label__closure = /*@__PURE__*/ _closure($for_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
const $input_error__closure = /*@__PURE__*/ _closure($try_content__input_error);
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
const $input_items = ($scope, input_items) => $input_items$1($scope["#childScope/1"], input_items);
const $input = ($scope, input) => {
	$input_error($scope, input.error);
	$input_items($scope, input.items);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

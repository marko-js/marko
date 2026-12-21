// tags/shows-values.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/tags/shows-values.marko/subscribe/input_label#0", "input_label/6", ($scope) => _text($scope["#text/1"], $scope._._.input_label), ($scope) => $scope._._);
const $await_content__setup = ($scope) => {
	$await_content__input_label($scope);
	$await_content__i($scope);
};
const $await_content__i__OR__value = /*@__PURE__*/ _or_setup("__tests__/tags/shows-values.marko/setup/i+value#4", 4, ($scope) => _text($scope["#text/0"], $scope.value + $scope._.i));
const $await_content__i = /*@__PURE__*/ _closure_get("i/7", $await_content__i__OR__value);
const $await_content__value = /*@__PURE__*/ _const("value", $await_content__i__OR__value);
const $await_content__$params = $await_content__value;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span><!> <!></span>", "D%c%", $await_content__setup);
const $for_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $for_content__input_promise = /*@__PURE__*/ _register("__tests__/tags/shows-values.marko/setup/input_promise#2", /*@__PURE__*/ _for_closure("#text/0", ($scope) => $for_content__await_promise($scope, $scope._.input_promise), 5));
const $for_content__setup = ($scope) => {
	$for_content__input_promise._($scope);
	$await_content($scope);
};
const $for_content__i = /*@__PURE__*/ _const("i");
const $for_content__$params = $for_content__i;
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
function $setup$1($scope) {
	$for($scope, [[1, 2]]);
}
const $input$1 = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_label$1($scope, input.label);
};
const $input_promise = /*@__PURE__*/ _const("input_promise", $for_content__input_promise);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label$1 = /*@__PURE__*/ _const("input_label", $input_label__closure);
var shows_values_default = /*@__PURE__*/ _template("__tests__/tags/shows-values.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$input_promise($scope["#childScope/0"], resolveAfter(1, 1));
}
const $input_label = ($scope, input_label) => $input_label$1($scope["#childScope/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

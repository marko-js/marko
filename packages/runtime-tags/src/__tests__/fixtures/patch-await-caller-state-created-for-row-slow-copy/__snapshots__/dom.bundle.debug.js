// tags/show-await.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $await_content__input_item = /*@__PURE__*/ _closure_get("input_item/6", ($scope) => _text($scope["#text/0"], $scope._.input_item), "__tests__/tags/show-await.marko_1_input_item#0:4/subscribe");
const $await_content__setup = ($scope) => {
	$await_content__input_item($scope);
	$await_content__input_label($scope);
};
const $await_content__input_label = /*@__PURE__*/ _closure_get("input_label/7", ($scope) => _text($scope["#text/1"], $scope._.input_label), "__tests__/tags/show-await.marko_1_input_label#0:5/subscribe");
const $await_content__$params = ($scope, x) => _text($scope["#text/2"], x);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p><!>:<!>:<!></p>", "D%c%c%", $await_content__setup);
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $setup$1 = $await_content;
const $input_promise$1 = $await_promise;
const $input$1 = ($scope, input) => {
	$input_promise$1($scope, input.promise);
	$input_item($scope, input.item);
	$input_label($scope, input.label);
};
const $input_item__closure = /*@__PURE__*/ _closure($await_content__input_item);
const $input_item = /*@__PURE__*/ _const("input_item", $input_item__closure);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var show_await_default = /*@__PURE__*/ _template("__tests__/tags/show-await.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<button class=swap>swap</button><!><!>";
const $walks = " b%c";
const $for_content__p = /*@__PURE__*/ _for_closure("#text/1", ($scope) => $input_promise$1($scope["#childScope/0"], $scope._.p), "__tests__/template.marko_1_p#0:6/setup", 7);
const $for_content__setup = ($scope) => {
	$for_content__p._($scope);
	$setup$1($scope["#childScope/0"]);
	$input_label($scope["#childScope/0"], "static");
	$input_item($scope["#childScope/0"], $scope["#LoopKey"]);
};
const $p = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_p#6/fill", "p/6", $for_content__p);
const $input_promise = $p;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$p($scope, Promise.resolve("swapped"));
}));
const $setup = $setup__script;
const $for = /*@__PURE__*/ _for_of("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $for_content__setup);
const $input_items = ($scope, input_items) => $for($scope, [input_items, (item) => item]);
const $input = ($scope, input) => {
	$input_promise($scope, input.promise);
	$input_items($scope, input.items);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

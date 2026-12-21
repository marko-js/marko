// child.marko
const $template$1 = "<div></div>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input_name__OR__input_item__script = _script_patch(_filled_id("__tests__/child.marko/effect/input_name+input_item#0 input_name input_item"), ($scope) => document.querySelector("." + $scope.input_name).dataset.item = JSON.stringify($scope.input_item));
const $input_name__OR__input_item = /*@__PURE__*/ _or_setup("__tests__/child.marko/setup/input_name+input_item#1", 5, $input_name__OR__input_item__script);
const $input_name = /*@__PURE__*/ _const("input_name", ($scope) => {
	_attr_class($scope["#div/0"], $scope.input_name);
	$input_name__OR__input_item($scope);
});
const $input_item = /*@__PURE__*/ _const("input_item", $input_name__OR__input_item);
const $input$1 = ($scope, input) => {
	$input_name($scope, input.name);
	$input_item($scope, input.item);
};
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template$1, " b", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<main>${_w0}${_w1}<!></main>`)($template$1, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D/${_w0}&/${_w1}&%l`)(" b", " b");
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "loading");
const $await_content__item = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/item#1", "item/9", ($scope) => $input_item($scope["#childScope/1"], $scope._._.item), ($scope) => $scope._._);
const $await_content__setup = ($scope) => {
	$await_content__item($scope);
	$input_name($scope["#childScope/1"], "c");
};
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", /*@__PURE__*/ ((_w0) => `<span> </span>${_w0}`)($template$1), /*@__PURE__*/ ((_w0) => `D l/${_w0}&`)(" b"), $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#0", "input_promise/8", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $item__closure = /*@__PURE__*/ _closure($await_content__item);
const $item = /*@__PURE__*/ _const("item", ($scope) => {
	$input_item($scope["#childScope/0"], $scope.item);
	$input_item($scope["#childScope/1"], $scope.item);
	$item__closure($scope);
});
const $input_label = ($scope, input_label) => $item($scope, { label: input_label });
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
function $setup($scope) {
	$input_name($scope["#childScope/0"], "a");
	$input_name($scope["#childScope/1"], "b");
	$try($scope);
}
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_promise($scope, input.promise);
};
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $placeholder_content = _content_resume("__tests__/tags/panel.marko_4*content", "loading");
const $await_content__input_value = /*@__PURE__*/ _closure_get("input_value/7", ($scope) => _text($scope["#text/1"], $scope._._._.input_value), ($scope) => $scope._._._, "__tests__/tags/panel.marko_3_input_value#0:5/subscribe");
const $await_content__setup = $await_content__input_value;
const $await_content__$params = ($scope, label) => _text($scope["#text/0"], label);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span><!> <!></span>", "D%c%", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get("input_promise/6", ($scope) => $try_content__await_promise($scope, $scope._._.input_promise), ($scope) => $scope._._, "__tests__/tags/panel.marko_2_input_promise#0:4/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $if_content__setup = $if_content__try;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show$1 = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input$1 = ($scope, input) => {
	$input_show$1($scope, input.show);
	$input_promise$1($scope, input.promise);
	$input_value($scope, input.value);
};
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise$1 = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
const $input_value__closure = /*@__PURE__*/ _closure($await_content__input_value);
const $input_value = /*@__PURE__*/ _const("input_value", $input_value__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>increment</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $value = /*@__PURE__*/ _let("value/6", ($scope) => $input_value($scope["#childScope/1"], $scope.value));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$value($scope, +$scope.value + 1);
}));
function $setup($scope) {
	$value($scope, 1);
	$setup__script($scope);
}
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/1"], input_show);
const $input_promise = ($scope, input_promise) => $input_promise$1($scope["#childScope/1"], input_promise);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_promise($scope, input.promise);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

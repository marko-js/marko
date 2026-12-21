// tags/one.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content__OR__input_t = /*@__PURE__*/ _or_setup("__tests__/tags/one.marko/setup/input_content+input_t#0", 5, ($scope) => $dynamicTag($scope, $scope.input_content, ($_) => ({ title: $scope.input_t })));
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__OR__input_t);
const $input_t = /*@__PURE__*/ _const("input_t", $input_content__OR__input_t);
const $input$1 = ($scope, input) => {
	$input_content($scope, input.content);
	$input_t($scope, input.t);
};
var one_default = /*@__PURE__*/ _template("__tests__/tags/one.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=s>s</button>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&b`)("b%c");
const $one_content__input_y = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_y#2", "input_y/6", ($scope) => _text($scope["#text/0"], $scope._.input_y));
const $one_content__setup = $one_content__input_y;
const $one_content = _content_resume("__tests__/template.marko/content#1", "A<!>", "b%", $one_content__setup);
const $s = /*@__PURE__*/ _fill("__tests__/template.marko/fill/s#3", /*@__PURE__*/ _fill_let("s/5"));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$s($scope, +$scope.s + 1);
}));
function $setup($scope) {
	$input_content($scope["#childScope/1"], $one_content($scope));
	$s($scope, 0);
	$setup__script($scope);
}
const $input_y__closure = /*@__PURE__*/ _closure($one_content__input_y);
const $input_y = /*@__PURE__*/ _const("input_y", ($scope) => {
	$input_t($scope["#childScope/1"], $scope.input_y);
	$input_y__closure($scope);
});
const $input = ($scope, input) => $input_y($scope, input.y);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

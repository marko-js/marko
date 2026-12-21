// tags/child.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = "<button></button><!><!>";
const $walks = " b%c";
const $child_content__el_getter = /*@__PURE__*/ _hoist("#div/0");
const $child_content__input_label__script = _script("__tests__/template.marko/effect/input_label#2", ($scope) => {
	for (const div of $child_content__el_getter($scope)) div.textContent = $scope._._.input_label;
});
const $child_content__input_label = /*@__PURE__*/ _closure_get("input_label/6", $child_content__input_label__script, ($scope) => $scope._._, "__tests__/template.marko/subscribe/input_label#3");
const $child_content__setup = $child_content__input_label;
const $child_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<div></div>", " ", $child_content__setup);
const $if_content__setup = ($scope) => $input_content_direct($scope["#childScope/0"], $child_content($scope));
const $if = /*@__PURE__*/ _if("#text/1", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $show = /*@__PURE__*/ _let("show/5", ($scope) => $if($scope, $scope.show ? 0 : 1));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$show($scope, true);
}));
function $setup($scope) {
	$show($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($child_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

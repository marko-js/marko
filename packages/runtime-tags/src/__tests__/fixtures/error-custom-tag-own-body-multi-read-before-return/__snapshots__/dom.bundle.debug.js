// tags/child.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b1c";
const $setup$1 = ($_) => {};
_dynamic_tag_var_resume("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", 0, ($_) => $r);
const $r = _var_resume("__tests__/tags/child.marko_0_r#5/var", /*@__PURE__*/ _const("r", ($scope) => _return($scope, $scope.r)));
const $input_content = $dynamicTag;
const $input = ($scope, input) => $input_content($scope, input.content);
var child_default = /*@__PURE__*/ _template("__tests__/tags/child.marko", $template$1, "b1c", 0, /*@__PURE__*/ _debug_return_setup($input));

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<div> </div>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b0${_w0}&D l`)("b1c");
const $child_content__y__OR__x = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], _debug_assert_init($scope._, "x") + $scope._.y));
const $child_content__y = /*@__PURE__*/ _closure_get("y/5", $child_content__y__OR__x);
const $child_content__setup = ($scope) => {
	$child_content__y($scope);
	$child_content__x($scope);
	_return($scope, 1);
};
const $child_content__x = /*@__PURE__*/ _closure_get("x/6", $child_content__y__OR__x, 0, "__tests__/template.marko_1_x#0:4/subscribe");
const $child_content = /*@__PURE__*/ _content("__tests__/template.marko_1*content", "<span> </span>", "D ", /*@__PURE__*/ _debug_return_setup($child_content__setup));
const $y = /*@__PURE__*/ _let("y/3");
function $setup($scope) {
	$input_content($scope["#childScope/0"], $child_content($scope));
	_var($scope, "#childScope/0", $x);
	$y($scope, 1);
}
const $x__closure = /*@__PURE__*/ _closure($child_content__x);
const $x = _var_resume("__tests__/template.marko_0_x#4/var", /*@__PURE__*/ _const("x", ($scope) => {
	_text($scope["#text/2"], $scope.x);
	$x__closure($scope);
}));
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

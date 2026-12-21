// tags/fwd.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Wrap_content__$params = ($scope, $params2) => $Wrap_content__dynamicTag($scope, $params2[0].content);
const $Wrap_content = /*@__PURE__*/ _content("__tests__/tags/fwd.marko/content#2", "<div class=wrap><!></div>", "D%", 0, $Wrap_content__$params);
const $globalppWrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $globalppWrap_content__input_content = /*@__PURE__*/ _closure_get_setup("__tests__/tags/fwd.marko/subscribe/input_content#1", "input_content/6", ($scope) => $globalppWrap_content__dynamicTag($scope, $scope._.input_content), 0, "__tests__/tags/fwd.marko/subscribers/input_content#4", 0);
const $globalppWrap_content__setup = $globalppWrap_content__input_content;
const $globalppWrap_content = /*@__PURE__*/ _content("__tests__/tags/fwd.marko/content#0", "<!><!><!>", "b%", $globalppWrap_content__setup);
_content_closures_resume($globalppWrap_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $globalppWrap_content);
const $Wrap__$global_p = /*@__PURE__*/ _fill_global("__tests__/tags/fwd.marko/global/$global_p#3", /*@__PURE__*/ _global_or(5, ($scope) => $dynamicTag($scope, _debug_global_read($scope.$global, "p") ? "p" : $scope.Wrap)), "p");
const $Wrap = /*@__PURE__*/ _const("Wrap", $Wrap__$global_p);
function $setup$1($scope) {
	$Wrap($scope, { content: $Wrap_content($scope) });
}
const $input = ($scope, input) => $input_content($scope, input.content);
const $input_content__closure = /*@__PURE__*/ _closure($globalppWrap_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var fwd_default = /*@__PURE__*/ _template("__tests__/tags/fwd.marko", $template$1, "b%c", $setup$1, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button class=toggle>toggle</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)("b%c");
const $B_content = _content_resume("__tests__/template.marko/content#2", "<em>b</em>");
const $A_content = _content_resume("__tests__/template.marko/content#1", "<em>a</em>");
const $A__OR__B__OR__which = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/A+B+which#4", 5, ($scope) => $input_content($scope["#childScope/0"], $scope.which ? $scope.A : $scope.B), 2);
const $A = /*@__PURE__*/ _const("A", $A__OR__B__OR__which);
const $B = /*@__PURE__*/ _const("B", $A__OR__B__OR__which);
const $which = /*@__PURE__*/ _fill("__tests__/template.marko/fill/which#3", /*@__PURE__*/ _fill_let("which/4", $A__OR__B__OR__which));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$which($scope, !$scope.which);
}));
function $setup($scope) {
	$setup$1($scope["#childScope/0"]);
	$A($scope, { content: $A_content($scope) });
	$B($scope, { content: $B_content($scope) });
	$which($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

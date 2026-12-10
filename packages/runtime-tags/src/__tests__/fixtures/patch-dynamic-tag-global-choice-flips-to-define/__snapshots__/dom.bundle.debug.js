// tags/fwd.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Wrap_content__$params = ($scope, $params2) => $Wrap_content__dynamicTag($scope, $params2[0].content);
const $Wrap_content = /*@__PURE__*/ _content("__tests__/tags/fwd.marko_2*content", "<div class=wrap><!></div>", "D%", 0, $Wrap_content__$params);
const $globalppWrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $globalppWrap_content__input_content = /*@__PURE__*/ _closure_get("input_content/6", ($scope) => $globalppWrap_content__dynamicTag($scope, $scope._.input_content), "__tests__/tags/fwd.marko_1_input_content#0:3/subscribe", 0, "__tests__/tags/fwd.marko_0_input_content#3/subscribers", 0);
const $globalppWrap_content__setup = $globalppWrap_content__input_content;
const $globalppWrap_content = /*@__PURE__*/ _content("__tests__/tags/fwd.marko_1*content", "<!><!><!>", "b%", $globalppWrap_content__setup);
_content_closures_resume($globalppWrap_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $globalppWrap_content);
const $Wrap__$global_p = /*@__PURE__*/ _fill_global("__tests__/tags/fwd.marko_0_Wrap#4_$global_p#10", ($scope) => $dynamicTag($scope, _debug_global_read($scope.$global, "p") ? "p" : $scope.Wrap), 5, "p");
const $Wrap = /*@__PURE__*/ _const("Wrap", $Wrap__$global_p);
function $setup$1($scope) {
	$Wrap($scope, { content: $Wrap_content($scope) });
}
const $input = ($scope, input) => $input_content($scope, input.content);
const $input_content__closure = /*@__PURE__*/ _closure($globalppWrap_content__input_content);
const $input_content = /*@__PURE__*/ _const("input_content", $input_content__closure);
var fwd_default = /*@__PURE__*/ _template("__tests__/tags/fwd.marko", $template$1, "b%c", $setup$1, $input);

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $fwd_content = /*@__PURE__*/ _content("__tests__/template.marko_2*content", "<em>x</em>");
const $if_content__setup = ($scope) => {
	$setup$1($scope["#childScope/0"]);
	$input_content($scope["#childScope/0"], $fwd_content($scope));
};
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#2/fill", "open/2", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

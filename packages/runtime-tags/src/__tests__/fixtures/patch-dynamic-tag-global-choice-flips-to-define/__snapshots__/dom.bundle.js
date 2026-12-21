// tags/fwd.marko
const $template = "<!><!><!>";
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $Wrap_content__$params = ($scope, $params2) => $Wrap_content__dynamicTag($scope, $params2[0].content);
const $Wrap_content = /*@__PURE__*/ _content$1("b2", "<div class=wrap><!></div>", "D%", 0, $Wrap_content__$params);
const $globalppWrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag(0);
const $globalppWrap_content__input_content = /*@__PURE__*/ _closure_get_setup("b1", 6, ($scope) => $globalppWrap_content__dynamicTag($scope, $scope._.d), 0, "b4", 0);
const $globalppWrap_content = /*@__PURE__*/ _content$1("b0", "<!><!><!>", "b%", $globalppWrap_content__input_content);
_content_closures_resume($globalppWrap_content);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag(0, $globalppWrap_content);
const $Wrap = /*@__PURE__*/ _const(4, /* @__PURE__ */ _fill_global("b3", /*@__PURE__*/ _global_or(5, ($scope) => $dynamicTag($scope, $scope.$.p ? "p" : $scope.e)), "p"));
function $setup($scope) {
	$Wrap($scope, { content: $Wrap_content($scope) });
}
const $input_content__closure = /*@__PURE__*/ _closure($globalppWrap_content__input_content);
const $input_content = /*@__PURE__*/ _const(3, $input_content__closure);

// template.marko
const $fwd_content = /*@__PURE__*/ _content$1("a1", "<em>x</em>");
const $if_content__setup = ($scope) => {
	$setup($scope.a);
	$input_content($scope.a, $fwd_content($scope));
};
const $if = /*@__PURE__*/ _if(0, /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $open = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(2, ($scope) => $if($scope, $scope.c ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.c);
}));

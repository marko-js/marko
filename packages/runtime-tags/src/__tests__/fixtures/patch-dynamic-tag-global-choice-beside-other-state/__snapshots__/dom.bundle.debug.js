// template.marko
const $template = "<button class=toggle> </button><!><!>";
const $walks = " D l%c";
const $globalppWrap_content = _content_resume("__tests__/template.marko/content#2", "<em>hello</em>");
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Wrap_content__$params = ($scope, $params2) => $Wrap_content__dynamicTag($scope, $params2[0].content);
const $Wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<div class=wrap><!></div>", "D%", 0, $Wrap_content__$params);
const $n = /*@__PURE__*/ _fill("__tests__/template.marko/fill/n#4", /*@__PURE__*/ _fill_let("n/3", ($scope) => _text($scope["#text/1"], $scope.n)));
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2", $globalppWrap_content);
const $Wrap__$global_p = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_p#3", /*@__PURE__*/ _global_or(5, ($scope) => $dynamicTag($scope, _debug_global_read($scope.$global, "p") ? "p" : $scope.Wrap)), "p");
const $Wrap = /*@__PURE__*/ _const("Wrap", $Wrap__$global_p);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$Wrap($scope, { content: $Wrap_content($scope) });
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

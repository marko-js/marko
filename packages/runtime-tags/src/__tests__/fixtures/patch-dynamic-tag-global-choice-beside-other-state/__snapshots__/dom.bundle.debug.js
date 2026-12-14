// template.marko
const $template = "<button class=toggle> </button><!><!>";
const $walks = " D l%c";
const $globalppWrap_content = _content_resume("__tests__/template.marko_2*content", "<em>hello</em>");
const $Wrap_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Wrap_content__$params = ($scope, $params2) => $Wrap_content__dynamicTag($scope, $params2[0].content);
const $Wrap_content = /*@__PURE__*/ _content("__tests__/template.marko_1*content", "<div class=wrap><!></div>", "D%", 0, $Wrap_content__$params);
const $n = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_n#3/fill", "n/3", ($scope) => _text($scope["#text/1"], $scope.n));
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/2", $globalppWrap_content);
const $Wrap__$global_p = /*@__PURE__*/ _fill_global("__tests__/template.marko_0_Wrap#4_$global_p#12", ($scope) => $dynamicTag($scope, _debug_global_read($scope.$global, "p") ? "p" : $scope.Wrap), 5, "p");
const $Wrap = /*@__PURE__*/ _const("Wrap", $Wrap__$global_p);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$n($scope, +$scope.n + 1);
}));
function $setup($scope) {
	$n($scope, 0);
	$Wrap($scope, { content: $Wrap_content($scope) });
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

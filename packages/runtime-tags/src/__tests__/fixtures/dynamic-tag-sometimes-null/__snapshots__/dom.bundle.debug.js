// template.marko
const $template = "<!><!><button></button>";
const $walks = "b%b b";
const $x_content = _content_resume("__tests__/template.marko/content#1", "Body Content");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $x_content);
const $x = /*@__PURE__*/ _let("x/2", ($scope) => $dynamicTag($scope, $scope.x));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$x($scope, $scope.x ? null : "div");
}));
function $setup($scope) {
	$x($scope, null);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

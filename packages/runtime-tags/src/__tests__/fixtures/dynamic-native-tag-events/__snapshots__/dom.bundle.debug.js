// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $tagName_content = _content_resume("__tests__/template.marko/content#1", "body content");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $tagName_content);
const $tagName = /*@__PURE__*/ _let("tagName/1", ($scope) => $dynamicTag($scope, $scope.tagName, ($_) => ({
	class: "A",
	onClick: $onClick($scope)
})));
function $setup($scope) {
	$tagName($scope, "span");
}
const $onClick = ($scope) => function() {
	$tagName($scope, $scope.tagName === "span" ? "div" : "span");
};
_resumed["__tests__/template.marko/fn/$onClick#0"] = $onClick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);

// template.marko
const $template = "<div id=a></div>";
const $walks = "b";
const $portal_content__portal = /*@__PURE__*/ _portal("<span>two</span>");
const $portal_content__setup = ($scope) => _portal_with($scope, "#a", (el) => $portal_content__portal($scope, el));
const $portal = /*@__PURE__*/ _portal("<span>one</span>", 0, $portal_content__setup);
function $setup($scope) {
	_portal_with($scope, "#a", (el) => $portal($scope, el));
	_portal_with($scope, "#a", (el) => $portal2($scope, el));
}
const $portal2 = /*@__PURE__*/ _portal("<span>three</span>");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);

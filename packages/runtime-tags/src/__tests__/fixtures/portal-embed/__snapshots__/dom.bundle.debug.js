// template.marko
const $template = "<div id=a></div>";
const $walks = "b";
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _portal_on($scope, 0, document.body, "click", function(e, el) {
	el.setAttribute("data-hit", "yes");
}));
const $setup = $setup__script;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);

// template.marko
const $template = "<div id=a></div>";
const $walks = " b";
function handler() {
	console.log("native");
}
handler.p = true;
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#div/0"], "click", handler);
	_portal_with($scope, "#a", (el) => _portal_on($scope, 0, el, "click", function() {
		console.log("portal");
	}), 1);
});
const $setup = $setup__script;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup);

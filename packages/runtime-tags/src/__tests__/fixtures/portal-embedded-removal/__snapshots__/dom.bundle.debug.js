// template.marko
const $template = "<div id=embed-root><p>Embed content</p></div>";
const $walks = "b";
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => {
	_portal_seed($scope, 0, _portal_el("body", 1), (e) => e.classList.remove("embed-open"));
	if ("1") _portal_seed($scope, 1, _portal_el("body", 1), (e) => e.removeAttribute("data-embed"));
	_portal_style_resume($scope, 2, _portal_el("body", 1), "--embed: 1");
});
const $portal = /*@__PURE__*/ _portal("#portal/1", "<div class=embed-modal>Modal</div>");
function $setup($scope) {
	_portal_class_item($scope, 0, _portal_el("body", 1), "embed-open", 1);
	_portal_attr($scope, 1, _portal_el("body", 1), "data-embed", "1");
	_portal_style($scope, 2, _portal_el("body", 1), "--embed: 1");
	$portal($scope, _portal_el("body", 1));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);

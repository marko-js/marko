// template.marko
const $template = "<div id=embed-root><p>Embed content</p></div>";
const $walks = "b";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("embed-open");
	el.removeAttribute("data-embed");
	_portal_style_remove(el, "--embed: 1");
}
_script("__tests__/template.marko_0_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $portal = /*@__PURE__*/ _portal("<div class=embed-modal>Modal</div>");
function $setup($scope) {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_class_add(document.body, "embed-open");
		_debug_portal_attr_add(document.body, "data-embed", "1");
		_portal_style_add(document.body, "--embed: 1");
		$portal($scope, document.body);
	});
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b", $setup);

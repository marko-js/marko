// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function $portal_cleanup($scope) {
	const el = document.body;
	el.removeAttribute("data-mode");
}
_script("__tests__/template.marko_2_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.removeAttribute("data-mode");
}
_script("__tests__/template.marko_1_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_attr_add(document.body, "data-mode", "loading");
});
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", 0, 0, $placeholder_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup2);
		_debug_portal_attr_add(document.body, "data-mode", "ready");
	});
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("done", 1));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);

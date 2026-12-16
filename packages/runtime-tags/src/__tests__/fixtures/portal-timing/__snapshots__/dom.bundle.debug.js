// template.marko
const $template = "<!><!><div id=footer></div>";
const $walks = "b%c";
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		el.classList.remove("extra");
	}
}
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content = /*@__PURE__*/ _await_content("#text/0", " ", " ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
function $setup($scope) {
	_portal_with($scope, "#footer", (el) => {
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_class_add(el, "extra");
	}, 0);
	$await_content($scope);
	$await_promise($scope, resolveAfter("ready", 1));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);

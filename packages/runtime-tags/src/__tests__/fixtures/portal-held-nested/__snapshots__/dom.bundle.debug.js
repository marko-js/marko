// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
function $portal_cleanup($scope) {
	const el = document.body;
	if ($scope["Portal:0"] & 1) el.removeAttribute("data-phase");
}
_script("__tests__/template.marko_2_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content__v = ($scope, v) => {
	_text($scope["#text/0"], v);
	_portal_commit($scope, () => _portal_attr($scope, 0, 1, document.body, "data-phase", v));
};
const $await_content__portal = /*@__PURE__*/ _portal("<em>nested</em>");
const $await_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	$await_content__portal($scope, document.body);
});
const $await_content__$params = $await_content__v;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ", $await_content__setup);
const $portal_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $portal_content__setup = ($scope) => {
	$await_content($scope);
	$portal_content__await_promise($scope, resolveAfter("early", 1));
};
const $portal = /*@__PURE__*/ _portal("<!><!><!>", "b%", $portal_content__setup);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
function $setup($scope) {
	$portal($scope, document.body);
	$await_content2($scope);
	$await_promise($scope, resolveAfter("late", 2));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup);

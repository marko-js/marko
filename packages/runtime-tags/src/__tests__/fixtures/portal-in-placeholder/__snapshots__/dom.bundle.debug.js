// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!></main></body></html>";
const $walks = "DbE%n";
_script("__tests__/template.marko_2_#portal_resume#0/portal", ($scope) => {
	_portal_seed($scope, 0, _portal_el("body"), (e) => e.classList.remove("is-loading"));
	if ("loading") _portal_seed($scope, 1, _portal_el("body"), (e) => e.removeAttribute("data-status"));
	_portal_style_resume($scope, 2, _portal_el("body"), "--phase:0");
});
_script("__tests__/template.marko_4_#portal_resume#1/portal", ($scope) => {
	_portal_seed($scope, 0, _portal_el("body"), (e) => e.classList.remove("is-loaded"));
	if ("ready") _portal_seed($scope, 1, _portal_el("body"), (e) => e.removeAttribute("data-status"));
	_portal_style_resume($scope, 2, _portal_el("body"), "--phase:1");
});
const $portal_content2__v = /*@__PURE__*/ _closure_get("v/5", ($scope) => _text($scope["#text/0"], $scope._.v));
const $portal_content2__setup = $portal_content2__v;
const $await_content__portal = /*@__PURE__*/ _portal("#portal/2", "<div class=loaded-banner> </div>", "D ", $portal_content2__setup);
const $await_content__setup = ($scope) => {
	_portal_class_item($scope, 0, _portal_el("body"), "is-loaded", 1);
	_portal_attr($scope, 1, _portal_el("body"), "data-status", "ready");
	_portal_style($scope, 2, _portal_el("body"), "--phase:1");
	$await_content__portal($scope, _portal_el("body", 1));
};
const $await_content__v = /*@__PURE__*/ _const("v", ($scope) => _text($scope["#text/0"], $scope.v));
const $await_content__$params = $await_content__v;
const $placeholder_content__portal = /*@__PURE__*/ _portal("#portal/1", "<div class=loading-banner>Loading...</div>");
const $placeholder_content__setup = ($scope) => {
	_portal_class_item($scope, 0, _portal_el("body"), "is-loading", 1);
	_portal_attr($scope, 1, _portal_el("body"), "data-status", "loading");
	_portal_style($scope, 2, _portal_el("body"), "--phase:0");
	$placeholder_content__portal($scope, _portal_el("body", 1));
};
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<span>placeholder</span>", 0, $placeholder_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("Loaded", 1));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

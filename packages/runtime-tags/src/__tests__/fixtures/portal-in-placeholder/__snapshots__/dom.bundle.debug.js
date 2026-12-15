// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!></main></body></html>";
const $walks = "DbE%n";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("is-loading");
	el.removeAttribute("data-status");
	el.style.removeProperty("--phase");
}
_script("__tests__/template.marko_2_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.removeAttribute("data-nested");
}
_script("__tests__/template.marko_3_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_cleanup3($scope) {
	const el = document.body;
	el.classList.remove("is-loaded");
	el.removeAttribute("data-status");
	el.style.removeProperty("--phase");
}
_script("__tests__/template.marko_5_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
const $portal_content3__v = /*@__PURE__*/ _closure_get("v/5", ($scope) => _text($scope["#text/0"], $scope._.v));
const $portal_content3__setup = $portal_content3__v;
const $await_content__setup = ($scope) => {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup3);
		_debug_portal_class_add(document.body, "is-loaded");
		_debug_portal_attr_add(document.body, "data-status", "ready");
		_portal_style_add(document.body, "--phase", "1");
	});
	_portal_commit($scope, () => $await_content__portal($scope, document.body));
};
const $await_content__portal = /*@__PURE__*/ _portal("<div class=loaded-banner> </div>", "D ", $portal_content3__setup);
const $await_content__v = /*@__PURE__*/ _const("v", ($scope) => _text($scope["#text/0"], $scope.v));
const $await_content__$params = $await_content__v;
const $portal_content__portal = /*@__PURE__*/ _portal("<em>please wait</em>");
const $portal_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_attr_add(document.body, "data-nested", "pending");
	$portal_content__portal($scope, document.body);
});
const $placeholder_content__setup = ($scope) => {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_class_add(document.body, "is-loading");
		_debug_portal_attr_add(document.body, "data-status", "loading");
		_portal_style_add(document.body, "--phase", "0");
	});
	_portal_commit($scope, () => $placeholder_content__portal($scope, document.body));
};
const $placeholder_content__portal = /*@__PURE__*/ _portal("<div class=loading-banner>Loading...</div>", 0, $portal_content__setup);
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

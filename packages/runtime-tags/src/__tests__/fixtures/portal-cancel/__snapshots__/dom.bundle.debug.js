// template.marko
const $template = "<button id=go>go</button><!><!>";
const $walks = " b%c";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("busy");
}
_script("__tests__/template.marko_3_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.removeAttribute("data-mode");
}
_script("__tests__/template.marko_4_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_cleanup3($scope) {
	const el = document.body;
	el.classList.remove("failed");
}
_script("__tests__/template.marko_9_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
function $portal_cleanup4($scope) {
	const el = document.body;
	if ($scope["Portal:0"] & 1) el.removeAttribute("data-error");
}
_script("__tests__/template.marko_8_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup4));
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $portal_content2__portal = /*@__PURE__*/ _portal("<em>nested</em>");
const $portal_content2__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup3);
	_debug_portal_class_add(document.body, "failed");
	$portal_content2__portal($scope, document.body);
});
const $catch_content__portal = /*@__PURE__*/ _portal("<span id=failure>failed</span>", 0, $portal_content2__setup);
const $catch_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup4);
	$catch_content__portal($scope, document.body);
});
const $catch_content__$params = ($scope, err) => _portal_commit($scope, () => _portal_attr($scope, 0, 1, document.body, "data-error", err?.message));
const $catch_content = _content_resume("__tests__/template.marko_8*content", "<span>error</span>", 0, $catch_content__setup, $catch_content__$params);
const $placeholder_content2 = _content_resume("__tests__/template.marko_7*content", "<span>loading</span>");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content2__setup = ($scope) => {
	$await_content2($scope);
	$try_content2__await_promise($scope, rejectAfter(new Error("fail"), 1));
};
const $await_content__portal = /*@__PURE__*/ _portal("<span id=late>late</span>");
const $await_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_attr_add(document.body, "data-mode", "done");
	$await_content__portal($scope, document.body);
});
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "busy");
});
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "<span>loading</span>", 0, $placeholder_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("done", 1));
};
const $if_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $if_content__try2 = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content2__setup, $placeholder_content2, $catch_content);
const $if_content__setup = ($scope) => {
	$if_content__try($scope);
	$if_content__try2($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!><!>", "b%b%", $if_content__setup);
const $open = /*@__PURE__*/ _let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

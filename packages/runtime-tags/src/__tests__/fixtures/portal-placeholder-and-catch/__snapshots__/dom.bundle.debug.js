// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!></main></body></html>";
const $walks = "DbE%n";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("loading");
	el.removeAttribute("data-phase");
}
_script("__tests__/template.marko_2_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("errored");
	el.removeAttribute("data-phase");
}
_script("__tests__/template.marko_4_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $portal_content2__err_message = /*@__PURE__*/ _closure_get("err_message/6", ($scope) => _text($scope["#text/0"], $scope._.err_message), 0, "__tests__/template.marko_5_err_message#4:5/subscribe");
const $portal_content2__setup = $portal_content2__err_message;
const $catch_content__portal = /*@__PURE__*/ _portal("<div class=err-banner> </div>", "D ", $portal_content2__setup);
const $catch_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_class_add(document.body, "errored");
	_debug_portal_attr_add(document.body, "data-phase", "error");
	$catch_content__portal($scope, document.body);
});
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($portal_content2__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const("err_message", ($scope) => {
	_text($scope["#text/0"], $scope.err_message);
	$catch_content__err_message__closure($scope);
});
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content_resume("__tests__/template.marko_4*content", "<span>error: <!></span>", "Db%", $catch_content__setup, $catch_content__$params);
const $placeholder_content__portal = /*@__PURE__*/ _portal("<div class=ph-banner>Loading...</div>");
const $placeholder_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "loading");
	_debug_portal_attr_add(document.body, "data-phase", "loading");
	$placeholder_content__portal($scope, document.body);
});
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<span>loading</span>", 0, $placeholder_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, rejectAfter(new Error("fail"), 1));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, $placeholder_content, $catch_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

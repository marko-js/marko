// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!><!></main></body></html>";
const $walks = "DbE%b%n";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("caught");
	el.removeAttribute("data-state");
	el.style.removeProperty("color");
}
_script("__tests__/template.marko_2_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("tentative");
	el.removeAttribute("data-state");
	el.style.removeProperty("color");
}
_script("__tests__/template.marko_1_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_cleanup3($scope) {
	const el = document.body;
	el.removeAttribute("data-outer");
}
_script("__tests__/template.marko_6_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $placeholder_content = _content_resume("__tests__/template.marko_10*content", "<span>wait</span>");
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content3__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content3__setup = ($scope) => {
	$await_content2($scope);
	$try_content3__await_promise($scope, rejectAfter(new Error("outer"), 2));
};
const $catch_content2 = _content_resume("__tests__/template.marko_7*content", "<span>outer catch</span>");
const $try_content2__portal = /*@__PURE__*/ _portal("<em>early</em>");
const $try_content2__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content3__setup, $placeholder_content);
const $try_content2__setup = ($scope) => {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup3);
		_debug_portal_attr_add(document.body, "data-outer", "pending");
		$try_content2__portal($scope, document.body);
	});
	$try_content2__try($scope);
};
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $portal_content__err_message = /*@__PURE__*/ _closure_get("err_message/6", ($scope) => _text($scope["#text/0"], $scope._.err_message), 0, "__tests__/template.marko_3_err_message#2:5/subscribe");
const $portal_content__setup = $portal_content__err_message;
const $catch_content__setup = ($scope) => {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_class_add(document.body, "caught");
		_debug_portal_attr_add(document.body, "data-state", "error");
		_portal_style_add(document.body, "color", "blue");
	});
	_portal_commit($scope, () => $catch_content__portal($scope, document.body));
};
const $catch_content__portal = /*@__PURE__*/ _portal("<div class=caught-banner> </div>", "D ", $portal_content__setup);
const $catch_content__err_message__closure = /*@__PURE__*/ _closure($portal_content__err_message);
const $catch_content__err_message = /*@__PURE__*/ _const("err_message", ($scope) => {
	_text($scope["#text/0"], $scope.err_message);
	$catch_content__err_message__closure($scope);
});
const $catch_content__$params = ($scope, err) => $catch_content__err_message($scope, err?.message);
const $catch_content = _content_resume("__tests__/template.marko_2*content", "<p>Caught: <!></p>", "Db%", $catch_content__setup, $catch_content__$params);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<p> </p>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	_portal_commit($scope, () => {
		_portal_claim(document.body);
		_portal_cleanup($scope, $portal_cleanup2);
		_debug_portal_class_add(document.body, "tentative");
		_debug_portal_attr_add(document.body, "data-state", "trying");
		_portal_style_add(document.body, "color", "red");
	});
	_portal_commit($scope, () => $try_content__portal($scope, document.body));
	$await_content($scope);
	$try_content__await_promise($scope, rejectAfter(new Error("boom"), 1));
};
const $try_content__portal = /*@__PURE__*/ _portal("<div class=tentative-banner>Trying...</div>");
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $try2 = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content2);
function $setup($scope) {
	$try($scope);
	$try2($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

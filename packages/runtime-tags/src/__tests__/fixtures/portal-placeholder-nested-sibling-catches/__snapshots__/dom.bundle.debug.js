// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!></main></body></html>";
const $walks = "DbE%n";
function $portal_cleanup($scope) {
	const el = document.body;
	el.removeAttribute("data-mode");
	el.classList.remove("dark");
}
_script("__tests__/template.marko_2_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.removeAttribute("data-i");
}
_script("__tests__/template.marko_4_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_cleanup3($scope) {
	const el = document.body;
	el.removeAttribute("data-mode");
	el.classList.remove("dark");
}
_script("__tests__/template.marko_7_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
const $await_content3__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $catch_content2__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup3);
	_debug_portal_attr_add(document.body, "data-mode", "n2-err");
	_debug_portal_class_add(document.body, "dark");
});
const $catch_content2 = _content_resume("__tests__/template.marko_7*content", "<span class=c2>c2</span>", 0, $catch_content2__setup);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content3__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content2__$params);
const $try_content3__setup = ($scope) => {
	$await_content2($scope);
	$try_content3__await_promise($scope, rejectAfter(new Error("e2"), 2));
};
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $catch_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_attr_add(document.body, "data-i", "n1-err");
});
const $catch_content = _content_resume("__tests__/template.marko_4*content", "<span class=c1>c1</span>", 0, $catch_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content2__setup = ($scope) => {
	$await_content($scope);
	$try_content2__await_promise($scope, rejectAfter(new Error("e1"), 1));
};
const $placeholder_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_attr_add(document.body, "data-mode", "outer-ph");
	_debug_portal_class_add(document.body, "dark");
});
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<span>outer-ph</span>", 0, $placeholder_content__setup);
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content);
const $try_content__try2 = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content3__setup, 0, $catch_content2);
const $await_content3 = /*@__PURE__*/ _await_content("#text/2", "<span class=outer> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/2", $await_content3__$params);
const $try_content__setup = ($scope) => {
	$await_content3($scope);
	$try_content__try($scope);
	$try_content__try2($scope);
	$try_content__await_promise($scope, resolveAfter("outer", 3));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!><!>", "b%b%b%", $try_content__setup, $placeholder_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

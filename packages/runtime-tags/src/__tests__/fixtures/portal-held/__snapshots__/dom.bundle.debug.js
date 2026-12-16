// template.marko
const $template = "<div id=early></div><!><!><!><div id=footer></div>";
const $walks = "b%b%b%c";
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		el.classList.remove("early");
	}
}
function $portal_cleanup2($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		el.classList.remove("removed");
	}
}
_script("__tests__/template.marko_1_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
function $portal_cleanup3($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		el.classList.remove("loading");
	}
}
_script("__tests__/template.marko_5_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup3));
function $portal_cleanup4($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		el.classList.remove("done");
	}
}
_script("__tests__/template.marko_6_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup4));
const $await_content2__setup = ($scope) => _portal_with($scope, "#footer", (el) => {
	_portal_cleanup($scope, $portal_cleanup4);
	_debug_portal_class_add(el, "done");
}, 0);
const $placeholder_content__setup = ($scope) => _portal_with($scope, "#footer", (el) => {
	_portal_cleanup($scope, $portal_cleanup3);
	_debug_portal_class_add(el, "loading");
}, 0);
const $placeholder_content = _content_resume("__tests__/template.marko_5*content", 0, 0, $placeholder_content__setup);
const $await_content2 = /*@__PURE__*/ _await_content("#text/0", 0, 0, $await_content2__setup);
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content2__setup = ($scope) => {
	$await_content2($scope);
	$try_content2__await_promise($scope, resolveAfter(0, 2));
};
const $catch_content = _content_resume("__tests__/template.marko_2*content", "failed");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "a");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $try_content__setup = ($scope) => {
	_portal_with($scope, "#footer", (el) => {
		_portal_cleanup($scope, $portal_cleanup2);
		_debug_portal_class_add(el, "removed");
	}, 0);
	$await_content($scope);
	$try_content__await_promise($scope, rejectAfter("no", 1));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $try2 = /*@__PURE__*/ _try("#text/1", "<!><!><!>", "b%", $try_content2__setup, $placeholder_content);
const $await_content3 = /*@__PURE__*/ _await_content("#text/2", "late");
const $await_promise = /*@__PURE__*/ _await_promise("#text/2");
function $setup($scope) {
	_portal_with($scope, "#early", (el) => {
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_class_add(el, "early");
	}, 0);
	$await_content3($scope);
	$try($scope);
	$try2($scope);
	$await_promise($scope, resolveAfter(0, 3));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

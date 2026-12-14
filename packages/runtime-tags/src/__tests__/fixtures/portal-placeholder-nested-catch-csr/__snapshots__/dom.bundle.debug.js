// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><main><!></main></body></html>";
const $walks = "DbE%n";
function $portal_cleanup($scope) {
	const el = document.body;
	el.removeAttribute("data-mode");
	el.classList.remove("dark");
}
_script("__tests__/template.marko_3_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.removeAttribute("data-mode");
	el.classList.remove("dark");
}
_script("__tests__/template.marko_5_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $await_content2__$params = ($scope, v) => _text($scope["#text/0"], v);
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $catch_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_attr_add(document.body, "data-mode", "inner");
	_debug_portal_class_add(document.body, "dark");
});
const $catch_content = _content_resume("__tests__/template.marko_5*content", "<span class=caught>inner-caught</span>", 0, $catch_content__setup);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content2__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content2__setup = ($scope) => {
	$await_content($scope);
	$try_content2__await_promise($scope, rejectAfter(new Error("boom"), 1));
};
const $if_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_attr_add(document.body, "data-mode", "outer-ph");
	_debug_portal_class_add(document.body, "dark");
});
const $placeholder_content__if = /*@__PURE__*/ _if("#text/1", 0, 0, $if_content__setup);
const $placeholder_content__on = /*@__PURE__*/ _let("on/2", ($scope) => $placeholder_content__if($scope, $scope.on ? 0 : 1));
const $placeholder_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$placeholder_content__on($scope, !$scope.on);
}));
const $placeholder_content__setup = ($scope) => {
	$placeholder_content__on($scope, false);
	$placeholder_content__setup__script($scope);
};
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<button id=on>toggle</button><!><!>", " b%", $placeholder_content__setup);
const $try_content__try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content2__setup, 0, $catch_content);
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<span class=outer> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $try_content__setup = ($scope) => {
	$await_content2($scope);
	$try_content__try($scope);
	$try_content__await_promise($scope, resolveAfter("outer", 2));
};
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!><!>", "b%b%", $try_content__setup, $placeholder_content);
const $setup = $try;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

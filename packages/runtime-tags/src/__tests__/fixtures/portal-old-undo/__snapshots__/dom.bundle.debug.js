// template.marko
const $template = "<button id=go>go</button><button id=two>take</button><!><!><!>";
const $walks = " b b%b%c";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("busy");
	el.removeAttribute("data-mode");
}
_script("__tests__/template.marko_3_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("busy");
	el.removeAttribute("data-mode");
}
_script("__tests__/template.marko_5_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $if_content2__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_class_add(document.body, "busy");
	_debug_portal_attr_add(document.body, "data-mode", "other");
});
const $await_content__$params = ($scope, v) => _text($scope["#text/0"], v);
const $if_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "busy");
	_debug_portal_attr_add(document.body, "data-mode", "loading");
});
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__setup = ($scope) => {
	$await_content($scope);
	$try_content__await_promise($scope, resolveAfter("done", 1));
};
const $placeholder_content__if = /*@__PURE__*/ _if("#text/0", 0, 0, $if_content__setup);
const $placeholder_content__open = /*@__PURE__*/ _closure_get("open/6", ($scope) => $placeholder_content__if($scope, $scope._.open ? 0 : 1), 0, "__tests__/template.marko_1_open#0:4/subscribe");
const $placeholder_content__setup = $placeholder_content__open;
const $placeholder_content = _content_resume("__tests__/template.marko_1*content", "<!><!><!>", "b%", $placeholder_content__setup);
const $open__closure = /*@__PURE__*/ _closure($placeholder_content__open);
const $open = /*@__PURE__*/ _let("open/4", $open__closure);
const $if = /*@__PURE__*/ _if("#text/3", 0, 0, $if_content2__setup);
const $other = /*@__PURE__*/ _let("other/5", ($scope) => $if($scope, $scope.other ? 0 : 1));
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$open($scope, !$scope.open);
	});
	_on($scope["#button/1"], "click", function() {
		$other($scope, true);
	});
});
function $setup($scope) {
	$open($scope, true);
	$other($scope, false);
	$try($scope);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// template.marko
const $template = "<button id=go>go</button><!><!>";
const $walks = " b%c";
function $portal_cleanup($scope) {
	const el = document.body;
	el.classList.remove("foo");
	el.removeAttribute("data-mode");
}
_script("__tests__/template.marko_1_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
function $portal_cleanup2($scope) {
	const el = document.body;
	el.classList.remove("foo");
	el.removeAttribute("data-mode");
}
_script("__tests__/template.marko_2_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup2));
const $else_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup2);
	_debug_portal_class_add(document.body, "foo");
	_debug_portal_attr_add(document.body, "data-mode", "closed");
});
const $if_content__setup = ($scope) => _portal_commit($scope, () => {
	_portal_claim(document.body);
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(document.body, "foo");
	_debug_portal_attr_add(document.body, "data-mode", "open");
});
const $if = /*@__PURE__*/ _if("#text/1", 0, 0, $if_content__setup, 0, 0, $else_content__setup);
const $open = /*@__PURE__*/ _let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// template.marko
const $template = "<button id=go>go</button><div></div>";
const $walks = " b b";
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		el.removeAttribute("data-mode");
		el.classList.remove("extra");
		_portal_style_remove(el, "--x:1!important");
	}
}
const $open__script = _script("__tests__/template.marko_0_open#3", ($scope) => _attrs_script($scope, "#div/1"));
const $open = /*@__PURE__*/ _let("open/3", ($scope) => {
	_attrs_content($scope, "#div/1", {
		id: "a",
		...$scope.open ? {
			title: "blue",
			class: "light",
			style: "color:red"
		} : { title: "red" }
	});
	$open__script($scope);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	_portal_with($scope, "#a", (el) => {
		_portal_cleanup($scope, $portal_cleanup);
		_debug_portal_attr_add(el, "data-mode", "extra");
		_debug_portal_class_add(el, "extra");
		_portal_style_add(el, "--x:1!important");
	}, 0);
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

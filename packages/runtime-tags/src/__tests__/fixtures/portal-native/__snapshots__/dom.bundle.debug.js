// tags/target.marko
const $template$1 = "<div id=a></div>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $input_open = ($scope, input_open) => {
	_attr_class($scope["#div/0"], input_open ? "light" : "dark");
	_attr_style($scope["#div/0"], input_open ? "color:red" : "color:blue");
};
const $input = ($scope, input) => $input_open($scope, input.open);
var target_default = /*@__PURE__*/ _template("__tests__/tags/target.marko", $template$1, " b", 0, $input);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button id=go>go</button><button id=activate>activate</button>${_w0}<!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b b/${_w0}&%c`)(" b");
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		el.classList.remove("extra");
		_portal_style_remove(el, "--x:1");
	}
}
_script("__tests__/template.marko_1_#portal_resume#0/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $if_content__setup = ($scope) => _portal_with($scope, "#a", (el) => {
	_portal_cleanup($scope, $portal_cleanup);
	_debug_portal_class_add(el, "extra");
	_portal_style_add(el, "--x:1");
}, 0);
const $open = /*@__PURE__*/ _let("open/4", ($scope) => $input_open($scope["#childScope/2"], $scope.open));
const $if = /*@__PURE__*/ _if("#text/3", 0, 0, $if_content__setup);
const $active = /*@__PURE__*/ _let("active/5", ($scope) => $if($scope, $scope.active ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#button/0"], "click", function() {
		$open($scope, !$scope.open);
	});
	_on($scope["#button/1"], "click", function() {
		$active($scope, !$scope.active);
	});
});
function $setup($scope) {
	$open($scope, true);
	$active($scope, false);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

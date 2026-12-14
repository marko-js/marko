// template.marko
const $template = "<div id=a></div><div id=b></div><button id=go>go</button>";
const $walks = "c b";
function $portal_detach($scope, el) {
	el.removeAttribute("data-mode");
}
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope["Portal:0"]);
	if (el) {
		$portal_detach($scope, el);
	}
}
function $portal_detach2($scope, el) {
	el.removeAttribute("data-mode");
}
function $portal_cleanup2($scope) {
	const el = _portal_resolve($scope["Portal:1"]);
	if (el) {
		$portal_detach2($scope, el);
	}
}
const $target = /*@__PURE__*/ _let("target/3", ($scope) => {
	_portal_with($scope, $scope.target, (el, fresh) => {
		if (fresh) {
			_debug_portal_attr_add(el, "data-mode", "first");
		}
	}, 0, $portal_detach);
	_portal_with($scope, $scope.target === "#a" ? "#b" : "#a", (el, fresh) => {
		if (fresh) {
			_debug_portal_attr_add(el, "data-mode", "second");
		}
	}, 1, $portal_detach2);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$target($scope, $scope.target === "#a" ? "#b" : "#a");
}));
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_portal_cleanup($scope, $portal_cleanup2);
	$target($scope, "#a");
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "c b", $setup);

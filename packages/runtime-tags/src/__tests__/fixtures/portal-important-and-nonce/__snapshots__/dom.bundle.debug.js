// template.marko
const $template = "<html lang=en><head><title>x</title></head><body><div class=target-box></div><button id=toggle>Toggle</button></body></html>";
const $walks = "DbDb m";
function $portal_cleanup($scope) {
	const el = _portal_query(".target-box");
	if (el) {
		_portal_style_remove(el, "--x:10px");
		const $mask = $scope["Portal:0"];
		if ($mask) {
			if ($mask & 1) el.style.removeProperty("color");
			$scope["Portal:0"] = 0;
		}
	}
}
_script("__tests__/template.marko_0_#portal_resume#1/portal", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $important = /*@__PURE__*/ _let("important/2", ($scope) => _portal_with($scope, ".target-box", (el) => _portal_style_item($scope, 0, 1, el, "color", $scope.important ? "red !important" : "blue")));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$important($scope, !$scope.important);
}));
function $setup($scope) {
	_portal_cleanup($scope, $portal_cleanup);
	_portal_with($scope, ".target-box", (el) => _portal_style_add(el, "--x:10px"));
	$important($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

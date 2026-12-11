// template.marko
function $portal_cleanup($scope) {
	const el = $scope.S1 || _portal_query(".target-box");
	if (el) {
		_portal_style_remove(el, "--x:10px");
		if ($scope.S0 & 1) el.style.removeProperty("color");
	}
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $important = /*@__PURE__*/ _let(2, ($scope) => _portal_with($scope, ".target-box", (el) => _portal_style_item($scope, 0, 1, el, "color", $scope.c ? "red !important" : "blue"), 1));
const $setup__script = _script("a1", ($scope) => _on($scope.a, "click", function() {
	$important($scope, !$scope.c);
}));

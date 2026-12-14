// template.marko
const $open = /*@__PURE__*/ _let(5, ($scope) => {
	_portal_class_item($scope, 0, 1, document.body, "active", $scope.f);
	_portal_style_item($scope, 0, 2, document.body, "--flag", $scope.f && 1);
	_portal_attr($scope, 0, 4, document.body, "data-mode", $scope.f && "first");
	_portal_class_item($scope, 1, 1, document.body, "active", !$scope.f);
	_portal_style_item($scope, 1, 2, document.body, "--flag", !$scope.f && 2);
	_portal_attr($scope, 1, 4, document.body, "data-mode", !$scope.f && "second");
	_portal_with($scope, "#target", (el) => _portal_class_item($scope, 3, 1, el, "enabled", $scope.f), 4);
	_portal_with($scope, "#target", (el) => _portal_style($scope, 2, el, $scope.f ? "--mode:on" : ""), 4);
	_portal_with($scope, "#target", (el) => _portal_class($scope, 5, el, $scope.f ? "" : "enabled"), 7);
	_portal_with($scope, "#target", (el) => _portal_style($scope, 6, el, $scope.f ? "" : "--mode:off"), 7);
});
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.f);
}));

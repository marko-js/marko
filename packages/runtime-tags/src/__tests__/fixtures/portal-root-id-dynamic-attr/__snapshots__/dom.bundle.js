// template.marko
function $portal_detach($scope, el) {
	const $mask = $scope.S0;
	if ($mask) {
		if ($mask & 1) el.classList.remove("open");
		$scope.S0 = 0;
	}
}
const $open__OR__$portal_target = /*@__PURE__*/ _or(7, ($scope) => _portal_with($scope, $scope.g, (el, fresh) => {
	if (fresh) $scope.Ad($scope, el);
	_portal_class_item($scope, 0, 1, el, "open", $scope.f);
}, 1, $portal_detach));
const $open = /*@__PURE__*/ _let(5, $open__OR__$portal_target);
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.f);
}));

// template.marko
function $portal_detach($scope, el) {
	const $mask = $scope.S0;
	if ($mask) {
		if ($mask & 1) el.classList.remove("open");
		$scope.S0 = 0;
	}
}
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope.S1);
	if (el) $portal_detach($scope, el);
}
_script("a0", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $open__OR__$portal_target = /*@__PURE__*/ _or(7, ($scope) => _portal_with($scope, $scope.g, (el) => {
	const $prev = _portal_resolve($scope.S1);
	if ($prev !== el) {
		if ($prev) $portal_detach($scope, $prev);
		$scope.S1 = el;
	}
	_portal_class_item($scope, 0, 1, el, "open", $scope.f);
}));
const $open = /*@__PURE__*/ _let(5, $open__OR__$portal_target);
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$open($scope, !$scope.f);
}));

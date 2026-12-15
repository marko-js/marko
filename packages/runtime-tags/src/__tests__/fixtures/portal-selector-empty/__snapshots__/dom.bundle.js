// template.marko
function $portal_detach($scope, el) {
	const $mask = $scope.S2;
	if ($mask) {
		if ($mask & 1) el.removeAttribute("data-on");
		$scope.S2 = 0;
	}
}
function $portal_detach2($scope, el) {
	const $mask2 = $scope.S4;
	if ($mask2) {
		if ($mask2 & 1) el.removeAttribute("data-to");
		$scope.S4 = 0;
	}
}
const $open__OR__empty = /*@__PURE__*/ _or(10, ($scope) => _portal_with($scope, $scope.j, (el, fresh) => {
	if (fresh) $scope.Ae($scope, el);
	_portal_attr($scope, 2, 1, el, "data-on", $scope.h);
}, 3, $portal_detach));
const $open = /*@__PURE__*/ _let(7, ($scope) => {
	_portal_with($scope, "section:empty", (el) => _portal_attr($scope, 0, 1, el, "data-on", $scope.h), 1);
	$open__OR__empty($scope);
});
const $to = /*@__PURE__*/ _let(8, ($scope) => _portal_with($scope, $scope.i, (el, fresh) => {
	if (fresh) _portal_move($scope, "Ag", el);
	_portal_attr($scope, 4, 1, el, "data-to", $scope.i);
}, 5, $portal_detach2));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$open($scope, !$scope.h);
	$to($scope, $scope.h ? ".next:empty" : "#a");
}));

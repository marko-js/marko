// template.marko
function $portal_detach($scope, el) {
	const $mask = $scope.S1;
	if ($mask) {
		if ($mask & 1) el.removeAttribute("data-mode");
		$scope.S1 = 0;
	}
	_portal_class_cleanup($scope, 0, el);
}
function $portal_detach2($scope, el) {
	const $mask2 = $scope.S3;
	if ($mask2) {
		if ($mask2 & 1) el.removeAttribute("data-t");
		$scope.S3 = 0;
	}
}
const $portal_content2__target = /*@__PURE__*/ _closure_get(9, ($scope) => _text($scope.a, $scope._.g), 0, "a1");
const $portal_content__mode = /*@__PURE__*/ _closure_get(8, ($scope) => _text($scope.a, $scope._.f), 0, "a0");
const $portal_target2 = /*@__PURE__*/ _const(7, ($scope) => _portal_place($scope, $scope.h, (el) => _portal_move($scope, "Ac", el)));
const $mode__OR__$portal_target = ($scope) => _portal_with($scope, $scope.h, (el) => {
	_portal_attr($scope, 1, 1, el, "data-mode", $scope.f);
	_portal_class($scope, 0, el, `in-${$scope.f}`);
}, 2, $portal_detach);
const $mode__closure = /*@__PURE__*/ _closure($portal_content__mode);
const $mode = /*@__PURE__*/ _let(5, ($scope) => {
	$portal_target2($scope, `#${$scope.f}`);
	$mode__OR__$portal_target($scope);
	$mode__closure($scope);
});
const $target__closure = /*@__PURE__*/ _closure($portal_content2__target);
const $target = /*@__PURE__*/ _let(6, ($scope) => {
	_portal_place($scope, $scope.g, (el) => _portal_move($scope, "Ae", el));
	_portal_with($scope, $scope.g, (el) => _portal_attr($scope, 3, 1, el, "data-t", $scope.g), 4, $portal_detach2);
	$target__closure($scope);
});
const $setup__script = _script("a2", ($scope) => _on($scope.a, "click", function() {
	$mode($scope, $scope.f === "a" ? "b" : "a");
	$target($scope, $scope.g === "#a" ? "#b" : "#a");
}));

// template.marko
function $portal_detach($scope, el) {
	el.removeAttribute("data-mode");
}
function $portal_detach2($scope, el) {
	el.removeAttribute("data-mode");
}
const $target = /*@__PURE__*/ _let(3, ($scope) => {
	_portal_with($scope, $scope.d, (el, fresh) => {
		if (fresh) _attr(el, "data-mode", "first");
	}, 0, $portal_detach);
	_portal_with($scope, $scope.d === "#a" ? "#b" : "#a", (el, fresh) => {
		if (fresh) _attr(el, "data-mode", "second");
	}, 1, $portal_detach2);
});
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$target($scope, $scope.d === "#a" ? "#b" : "#a");
}));

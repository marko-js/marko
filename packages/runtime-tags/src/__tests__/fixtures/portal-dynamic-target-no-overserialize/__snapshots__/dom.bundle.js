// template.marko
function $portal_detach($scope, el) {
	const $mask = $scope.S1;
	if ($mask) {
		if ($mask & 1) el.classList.remove("on");
		if ($mask & 2) el.removeAttribute("data-big");
		$scope.S1 = 0;
	}
}
function $portal_cleanup($scope) {
	const el = _portal_resolve($scope.S2);
	if (el) $portal_detach($scope, el);
}
_script("a1", ($scope) => _portal_cleanup($scope, $portal_cleanup));
const $hits__script = _script("a2", ($scope) => _portal_on($scope, 0, _portal_resolve($scope.S2), "click", function() {
	$hits($scope, +$scope.i + 1);
}));
const $hits = /*@__PURE__*/ _let(8, ($scope) => {
	_text($scope.a, $scope.i);
	$hits__script($scope);
});

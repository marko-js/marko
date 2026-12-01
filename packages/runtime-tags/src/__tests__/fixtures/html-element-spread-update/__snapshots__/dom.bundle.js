// template.marko
const $attrs2__script = _script("a1", ($scope) => _attrs_script($scope, "a"));
const $attrs2 = /*@__PURE__*/ _const(3, ($scope) => {
	_attrs($scope, "a", $scope.d);
	$attrs2__script($scope);
});
const $count = /*@__PURE__*/ _let(2, ($scope) => {
	_text($scope.b, $scope.c);
	$attrs2($scope, {
		"data-count": $scope.c,
		onClick: $attrs($scope)
	});
});
const $attrs = ($scope) => function() {
	$count($scope, +$scope.c + 1);
};
_resumed.a0 = $attrs;

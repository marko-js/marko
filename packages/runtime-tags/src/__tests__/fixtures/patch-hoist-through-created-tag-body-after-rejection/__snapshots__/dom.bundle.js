// template.marko
const $label_getter = /*@__PURE__*/ _hoist(5, "Aa", "B4", "Ab");
const $read = _let(8, ($scope) => _text($scope.d, $scope.i));
const $setup__script = _script("a9", ($scope) => _on($scope.c, "click", function() {
	$read($scope, [...$label_getter($scope)].join(","));
}));
const $label = ($scope) => () => $scope._._.M + ":" + $scope.d;
_bind_resume("a0 d", $label);

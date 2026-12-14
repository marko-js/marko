// template.marko
const $label_getter = /*@__PURE__*/ _hoist(0, "B2", "Aa");
const $read = _let(6, ($scope) => _text($scope.c, $scope.g));
const $setup__script = _script("a3", ($scope) => _on($scope.b, "click", function() {
	$read($scope, [...$label_getter($scope)].join(","));
}));
const $label = ($scope) => () => $scope._.M;
_resumed.a0 = $label;

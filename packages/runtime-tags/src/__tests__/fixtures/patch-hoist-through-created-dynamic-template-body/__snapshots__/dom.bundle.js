// template.marko
const $label_getter = /*@__PURE__*/ _hoist(5, "Aa", "B2", "Aa");
const $read = _let(6, ($scope) => _text($scope.c, $scope.g));
const $setup__script = _script("a1", ($scope) => _on($scope.b, "click", function() {
	$read($scope, [...$label_getter($scope)].join(","));
}));
const $label = ($scope) => () => $scope._._.M + ":" + $scope.d;
_resumed[_filled_id("a0 d")] = $label;

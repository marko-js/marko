// tags/child.marko
const $read__script = _script_patch(_filled_id("b1 h"), ($scope) => console.log($scope.h()));
const $themeRead = ($scope) => function() {
	return $scope.d;
};
_resumed[_filled_id("b0 d")] = $themeRead;

// template.marko
const $count = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => _text($scope.b, $scope.g)));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));

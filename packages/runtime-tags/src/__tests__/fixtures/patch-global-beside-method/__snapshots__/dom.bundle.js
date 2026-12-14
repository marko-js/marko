// tags/child.marko
const $read__script = _script_patch("b2 h", ($scope) => console.log($scope.h()));
const $themeRead = ($scope) => function() {
	return $scope.d;
};
_bind_resume("b0 d", $themeRead);

// template.marko
const $count = /*@__PURE__*/ _fill_let("a1", 6, ($scope) => _text($scope.b, $scope.g));
const $setup__script = _script("a0", ($scope) => _on($scope.a, "click", function() {
	$count($scope, +$scope.g + 1);
}));

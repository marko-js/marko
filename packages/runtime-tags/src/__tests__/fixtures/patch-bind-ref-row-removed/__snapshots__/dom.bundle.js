// tags/child.marko
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$scope.d.hold($scope.d.actions);
}));

// template.marko
const $held = /*@__PURE__*/ _fill_let("a4", 6);
const $shown = _let(7, ($scope) => _text($scope.c, $scope.h));
const $setup__script = _script("a3", ($scope) => _on($scope.b, "click", function() {
	$shown($scope, $scope.g.read());
}));
const $hold = ($scope) => function(actions) {
	$held($scope._, actions);
};
const $actions = ($scope) => () => $scope.d;
_resumed.a1 = $hold;
_bind_resume("a0 d", $actions);

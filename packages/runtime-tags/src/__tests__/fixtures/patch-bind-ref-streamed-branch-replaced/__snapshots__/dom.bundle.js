// tags/child.marko
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$scope.d.hold($scope.d.actions);
}));

// template.marko
const $placeholder_content = _content$1("a6", "<em>loading</em>");
const $held = /*@__PURE__*/ _fill("a7", /*@__PURE__*/ _let(6));
const $shown = _let(7, ($scope) => _text($scope.c, $scope.h));
const $setup__script = _script("a4", ($scope) => _on($scope.b, "click", function() {
	$shown($scope, $scope.g.read());
}));
const $hold2 = ($scope) => function(actions) {
	$held($scope._._._, actions);
};
const $actions2 = ($scope) => () => $scope.b;
const $hold = ($scope) => function(actions) {
	$held($scope._._._, actions);
};
const $actions = ($scope) => () => $scope.b;
_resumed.a3 = $hold2;
_resumed[_filled_id("a2 b")] = $actions2;
_resumed.a1 = $hold;
_resumed[_filled_id("a0 b")] = $actions;

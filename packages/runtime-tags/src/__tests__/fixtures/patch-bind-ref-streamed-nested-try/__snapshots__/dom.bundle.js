// tags/child.marko
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$scope.d.hold($scope.d.actions);
}));

// template.marko
const $placeholder_content2 = _content$1("a8", "<em>inner</em>");
const $placeholder_content = _content$1("a10", "<em>loading</em>");
const $held = /*@__PURE__*/ _fill_let("a12", 7);
const $shown = _let(8, ($scope) => _text($scope.c, $scope.i));
const $setup__script = _script("a11", ($scope) => _on($scope.b, "click", function() {
	$shown($scope, $scope.h.read());
}));
const $hold = ($scope) => function(actions) {
	$held($scope._._._._._, actions);
};
const $actions = ($scope) => () => $scope.d;
_resumed.a1 = $hold;
_bind_resume("a0 d", $actions);

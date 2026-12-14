// tags/child.marko
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$scope.d.hold($scope.d.actions);
}));

// template.marko
const $catch_content = _content$1("a4", "<strong>caught</strong>");
const $placeholder_content = _content$1("a12", "<em>loading</em>");
const $held = /*@__PURE__*/ _fill_let("a15", 10);
const $shown = _let(11, ($scope) => _text($scope.d, $scope.l));
const $setup__script = _script("a13", ($scope) => _on($scope.c, "click", function() {
	$shown($scope, $scope.k ? $scope.k.read() : "nothing held");
}));
const $hold = ($scope) => function(actions) {
	$held($scope._._._._, actions);
};
const $actions = ($scope) => () => $scope.d;
_resumed.a1 = $hold;
_bind_resume("a0 d", $actions);

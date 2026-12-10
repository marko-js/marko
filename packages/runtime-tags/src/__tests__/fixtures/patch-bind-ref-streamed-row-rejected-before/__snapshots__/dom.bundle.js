// tags/child.marko
const $setup__script$1 = _script("b0", ($scope) => _on($scope.a, "click", function() {
	$scope.d.hold($scope.d.actions);
}));

// template.marko
const $catch_content__$params = ($scope, err) => _text($scope.a, err?.message);
const $catch_content = _content$1("a3", "<strong> </strong>", "D ", 0, $catch_content__$params);
const $placeholder_content = _content$1("a7", "<em>loading</em>");
const $held = /*@__PURE__*/ _fill_let("a9", 6);
const $shown = _let(7, ($scope) => _text($scope.c, $scope.h));
const $setup__script = _script("a8", ($scope) => _on($scope.b, "click", function() {
	$shown($scope, $scope.g ? $scope.g.read() : "nothing held");
}));
const $hold = ($scope) => function(actions) {
	$held($scope._._._, actions);
};
const $actions = ($scope) => () => $scope.d;
_resumed.a1 = $hold;
_bind_resume("a0 d", $actions);

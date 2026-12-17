// template.marko
const $nav = /*@__PURE__*/ _let(2, ($scope) => $nav_sent($scope, $scope.c?.sent));
const $nav_sent = /*@__PURE__*/ _const(3, ($scope) => _text($scope.a, $scope.d?.join("-") ?? "none"));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$nav($scope, $scope.c ? void 0 : { sent: [1, 2] });
}));

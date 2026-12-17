// template.marko
const $item = /*@__PURE__*/ _let(2, ($scope) => $item_onRead($scope, $scope.c?.onRead));
const $item_onRead = /*@__PURE__*/ _const(3, ($scope) => _text($scope.a, $scope.d?.() ?? "none"));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$item($scope, $scope.c ? void 0 : { onRead: () => 1 });
}));

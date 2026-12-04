// template.marko
const $placeholder_content = _content$1("a7", "<i>loading</i>");
const $send__script = _script("a8", ($scope) => _on($scope.a, "submit", $scope.n));
const $send = _action(_let(13, ($scope) => {
	$send_pending($scope, $scope.n?.pending);
	$send__script($scope);
}), 13, 0, ($_) => $send_pending, "a0");
const $send_pending = /*@__PURE__*/ _const(14, ($scope) => _attr($scope.c, "disabled", $scope.o));

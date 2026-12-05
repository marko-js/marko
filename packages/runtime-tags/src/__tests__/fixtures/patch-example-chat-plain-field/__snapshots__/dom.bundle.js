// template.marko
const $placeholder_content = _content$1("a7", "<i>loading</i>");
const $pattern2 = _action(_let(13, ($scope) => {
	$send($scope, $scope.n[0]);
	$pending($scope, $scope.n[1]);
}), 0, 1, "a0");
const $send__script = _script("a8", ($scope) => _on($scope.a, "submit", $scope.o));
const $send = /*@__PURE__*/ _const(14, $send__script);
const $pending = /*@__PURE__*/ _const(15, ($scope) => _attr($scope.c, "disabled", $scope.p));

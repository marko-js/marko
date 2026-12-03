// template.marko
const $msg = /*@__PURE__*/ _fill_draft("a3", 6, ($scope) => _text($scope.c, $scope.g));
const $send__script = _script("a2", ($scope) => _on($scope.a, "click", $scope.j));
const $send = _action(_let(9, ($scope) => {
	$send_pending($scope, $scope.j?.pending);
	$send__script($scope);
}), 9, ($scope) => $scope.i, ($_) => $send_pending, "a1");
const $send_pending = /*@__PURE__*/ _const(10, ($scope) => _text($scope.b, $scope.k ? "sending" : "send"));
const $sendFn2 = ($scope) => function() {
	$msg($scope, "");
};
_resumed.a0 = $sendFn2;

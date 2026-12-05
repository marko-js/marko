// template.marko
const $msg = /*@__PURE__*/ _fill_draft("a3", 6, ($scope) => _text($scope.c, $scope.g));
const $pattern2 = _action(_let(9, ($scope) => {
	$send($scope, $scope.j[0]);
	$pending($scope, $scope.j[1]);
}), ($scope) => $scope.i, 1, "a1");
const $send__script = _script("a2", ($scope) => _on($scope.a, "click", $scope.k));
const $send = /*@__PURE__*/ _const(10, $send__script);
const $pending = /*@__PURE__*/ _const(11, ($scope) => _text($scope.b, $scope.l ? "sending" : "send"));
const $sendFn2 = ($scope) => function() {
	$msg($scope, "");
};
_resumed.a0 = $sendFn2;

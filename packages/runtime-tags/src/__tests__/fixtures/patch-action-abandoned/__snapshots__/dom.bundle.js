// template.marko
const $placeholder_content = _content$1("a3", "<i>loading</i>");
const $msg = /*@__PURE__*/ _fill_draft("a5", 8, ($scope) => _text($scope.c, $scope.i));
const $pattern2 = _action(_let(11, ($scope) => {
	$send($scope, $scope.l[0]);
	$pending($scope, $scope.l[1]);
}), ($scope) => $scope.k, 1, "a1");
const $send__script = _script("a4", ($scope) => _on($scope.a, "click", $scope.m));
const $send = /*@__PURE__*/ _const(12, $send__script);
const $pending = /*@__PURE__*/ _const(13, ($scope) => _text($scope.b, $scope.n ? "sending" : "send"));
const $sendFn2 = ($scope) => function() {
	$msg($scope, "");
};
_resumed.a0 = $sendFn2;

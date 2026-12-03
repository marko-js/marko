// template.marko
const $placeholder_content = _content$1("a3", "<i>loading</i>");
const $msg = /*@__PURE__*/ _fill_draft("a5", 8, ($scope) => _text($scope.c, $scope.i));
const $send__script = _script("a4", ($scope) => _on($scope.a, "click", $scope.l));
const $send = _action(_let(11, ($scope) => {
	$send_pending($scope, $scope.l?.pending);
	$send__script($scope);
}), 11, ($scope) => $scope.k, ($_) => $send_pending, "a1");
const $send_pending = /*@__PURE__*/ _const(12, ($scope) => _text($scope.b, $scope.m ? "sending" : "send"));
const $sendFn2 = ($scope) => function() {
	$msg($scope, "");
};
_resumed.a0 = $sendFn2;

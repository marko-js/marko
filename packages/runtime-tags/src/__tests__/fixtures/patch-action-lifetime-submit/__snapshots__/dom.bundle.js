// template.marko
const $await_content__$params = ($scope, r) => _text($scope.a, r);
const $await_content = /*@__PURE__*/ _await_content(0, "<i> </i>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise(0, $await_content__$params);
const $if_content__receipt = /*@__PURE__*/ _if_closure(2, 0, ($scope) => $if_content__await_promise($scope, $scope._.d));
const $if_content__setup = ($scope) => {
	$if_content__receipt._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if(2, "<!><!><!>", "b%", $if_content__setup);
const $receipt = /*@__PURE__*/ _fill_let("a3", 3, ($scope) => {
	$if($scope, $scope.d ? 0 : 1);
	$if_content__receipt($scope);
});
const $pattern2 = _action(_let(5, ($scope) => {
	$send($scope, $scope.f[0]);
	$pending($scope, $scope.f[1]);
}), ($scope) => $scope.e, 1, "a1");
const $send__script = _script("a2", ($scope) => _on($scope.a, "submit", $scope.g));
const $send = /*@__PURE__*/ _const(6, $send__script);
const $pending = /*@__PURE__*/ _const(7, ($scope) => _text($scope.b, $scope.h ? "sending" : "send"));
const $sendFn2 = ($scope) => function() {
	$receipt($scope, new Promise((resolve) => {
		globalThis.settleReceipt = resolve;
	}));
};
_resumed.a0 = $sendFn2;

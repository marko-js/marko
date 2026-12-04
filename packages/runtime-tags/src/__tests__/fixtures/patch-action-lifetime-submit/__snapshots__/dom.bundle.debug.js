// template.marko
const $template = "<form method=POST action=/send><button> </button></form><!><!>";
const $walks = " E m%c";
const $await_content__$params = ($scope, r) => _text($scope["#text/0"], r);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<i> </i>", "D ");
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__receipt = /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__await_promise($scope, $scope._.receipt));
const $if_content__setup = ($scope) => {
	$if_content__receipt._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $receipt = _let("receipt/3", ($scope) => {
	$if($scope, $scope.receipt ? 0 : 1);
	$if_content__receipt($scope);
});
const $send__script = _script("__tests__/template.marko_0_send#5", ($scope) => _on($scope["#form/0"], "submit", $scope.send));
const $send = _action_resume(_let("send/5", ($scope) => {
	$send_pending($scope, $scope.send?.pending);
	$send__script($scope);
}), "send/5", ($scope) => $scope.$sendFn, ($_) => $send_pending, "__tests__/template.marko_0_send#5/action");
const $sendFn3 = /*@__PURE__*/ _const("$sendFn", ($scope) => $send($scope, $scope.$sendFn));
function $setup($scope) {
	$receipt($scope, null);
	$sendFn3($scope, $sendFn2($scope));
}
const $send_pending = /*@__PURE__*/ _const("send_pending", ($scope) => _text($scope["#text/1"], $scope.send_pending ? "sending" : "send"));
const $sendFn2 = ($scope) => function() {
	$receipt($scope, new Promise((resolve) => {
		globalThis.settleReceipt = resolve;
	}));
};
_resumed["__tests__/template.marko_0/sendFn2"] = $sendFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

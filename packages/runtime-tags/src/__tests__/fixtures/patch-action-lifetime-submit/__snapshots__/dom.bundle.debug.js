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
const $receipt = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_receipt#3/fill", "receipt/3", ($scope) => {
	$if($scope, $scope.receipt ? 0 : 1);
	$if_content__receipt($scope);
});
const $pattern2 = _action_resume(_let("$pattern/5", ($scope) => {
	$send($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), ($scope) => $scope.$sendFn, 1, "__tests__/template.marko_0_$pattern#5/action");
const $sendFn3 = /*@__PURE__*/ _const("$sendFn", ($scope) => $pattern2($scope, $scope.$sendFn));
function $setup($scope) {
	$receipt($scope, null);
	$sendFn3($scope, $sendFn2($scope));
}
const $send__script = _script("__tests__/template.marko_0_send#6", ($scope) => _on($scope["#form/0"], "submit", $scope.send));
const $send = /*@__PURE__*/ _const("send", $send__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/1"], $scope.pending ? "sending" : "send"));
const $sendFn2 = ($scope) => function() {
	$receipt($scope, new Promise((resolve) => {
		globalThis.settleReceipt = resolve;
	}));
};
_resumed["__tests__/template.marko_0/sendFn2"] = $sendFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

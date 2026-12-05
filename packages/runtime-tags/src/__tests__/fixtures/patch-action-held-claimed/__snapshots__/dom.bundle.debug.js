// template.marko
const $template = "<a href=/next> </a><p> </p>";
const $walks = " D lD l";
const $msg = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_msg#6/fill", "msg/6", ($scope) => _text($scope["#text/2"], $scope.msg));
const $input_msg = $msg;
const $pattern2 = _action_resume(_let("$pattern/9", ($scope) => {
	$send($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), ($scope) => $scope.$sendFn, 1, "__tests__/template.marko_0_$pattern#9/action");
const $sendFn3 = /*@__PURE__*/ _const("$sendFn", ($scope) => $pattern2($scope, $scope.$sendFn));
function $setup($scope) {
	$sendFn3($scope, $sendFn2($scope));
}
const $send__script = _script("__tests__/template.marko_0_send#10", ($scope) => _on($scope["#a/0"], "click", $scope.send));
const $send = /*@__PURE__*/ _const("send", $send__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/1"], $scope.pending ? "sending" : "send"));
const $input = ($scope, input) => $input_msg($scope, input.msg);
const $sendFn2 = ($scope) => function() {
	$msg($scope, "");
};
_resumed["__tests__/template.marko_0/sendFn2"] = $sendFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// template.marko
const $template = "<a href=/next> </a><p> </p><!><!>";
const $walks = " D lD l%c";
const $await_content__$params = ($scope, x) => _text($scope["#text/0"], x);
const $placeholder_content = _content_resume("__tests__/template.marko_2*content", "<i>loading</i>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_wait = /*@__PURE__*/ _closure_get("input_wait/14", ($scope) => $try_content__await_promise($scope, $scope._.input_wait), "__tests__/template.marko_1_input_wait#0:7/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_wait($scope);
	$await_content($scope);
};
const $msg = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_msg#8/fill", "msg/8", ($scope) => _text($scope["#text/2"], $scope.msg));
const $input_msg = $msg;
const $pattern2 = _action_resume(_let("$pattern/11", ($scope) => {
	$send($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), ($scope) => $scope.$sendFn, 1, "__tests__/template.marko_0_$pattern#11/action");
const $sendFn3 = /*@__PURE__*/ _const("$sendFn", ($scope) => $pattern2($scope, $scope.$sendFn));
const $try = /*@__PURE__*/ _try("#text/3", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
function $setup($scope) {
	$sendFn3($scope, $sendFn2($scope));
	$try($scope);
}
const $send__script = _script("__tests__/template.marko_0_send#12", ($scope) => _on($scope["#a/0"], "click", $scope.send));
const $send = /*@__PURE__*/ _const("send", $send__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/1"], $scope.pending ? "sending" : "send"));
const $input = ($scope, input) => {
	$input_msg($scope, input.msg);
	$input_wait($scope, input.wait);
};
const $input_wait__closure = /*@__PURE__*/ _closure($try_content__input_wait);
const $input_wait = /*@__PURE__*/ _const("input_wait", $input_wait__closure);
const $sendFn2 = ($scope) => function() {
	$msg($scope, "");
};
_resumed["__tests__/template.marko_0/sendFn2"] = $sendFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

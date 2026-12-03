// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content__msg = /*@__PURE__*/ _fill_draft("__tests__/template.marko_1_msg#3/fill", "msg/3", ($scope) => _text($scope["#text/2"], $scope.msg));
const $if_content__input_msg = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__msg($scope, $scope._.input_msg), "__tests__/template.marko_1_input_msg#0:4/setup");
const $if_content__send__script = _script("__tests__/template.marko_1_send#6", ($scope) => _on($scope["#a/0"], "click", $scope.send));
const $if_content__send = _action_resume(_fill_let_resume("__tests__/template.marko_1_send#6/fill", "send/6", ($scope) => {
	$if_content__send_pending($scope, $scope.send?.pending);
	$if_content__send__script($scope);
}), "send/6", ($scope) => $scope.$sendFn, ($_) => $if_content__send_pending, "__tests__/template.marko_1_send#6/action");
const $if_content__$sendFn = /*@__PURE__*/ _const("$sendFn", ($scope) => $if_content__send($scope, $scope.$sendFn));
const $if_content__setup = ($scope) => {
	$if_content__input_msg._($scope);
	$if_content__$sendFn($scope, $sendFn2($scope));
};
const $if_content__send_pending = /*@__PURE__*/ _const("send_pending", ($scope) => _text($scope["#text/1"], $scope.send_pending ? "sending" : "send"));
const $if = /*@__PURE__*/ _if("#text/0", "<a href=/next> </a><p> </p>", " D lD ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_msg($scope, input.msg);
};
const $input_msg = /*@__PURE__*/ _const("input_msg", $if_content__input_msg);
const $sendFn2 = ($scope) => function() {
	$if_content__msg($scope, "");
};
_resumed["__tests__/template.marko_1/sendFn2"] = $sendFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

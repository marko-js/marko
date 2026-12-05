// template.marko
const $template = "<form method=POST action=/chat><input name=msg><button>Send</button><!></form>";
const $walks = " D b b%l";
const $if_content__input_flash_issues_msg = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => _text($scope["#text/0"], $scope._.input_flash_issues_msg), "__tests__/template.marko_1_input_flash_issues_msg#0:10/setup");
const $if_content__setup = $if_content__input_flash_issues_msg;
const $msg = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_msg#11/fill", "msg/11", ($scope) => _attr_input_value($scope, "#input/1", $scope.msg, $valueChange($scope)));
const $input_flash_values_msg = ($scope, input_flash_values_msg) => $msg($scope, input_flash_values_msg ?? "");
const $pattern2 = _action_resume(_let("$pattern/14", ($scope) => {
	$send($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), ($scope) => $scope.$sendFn, 1, "__tests__/template.marko_0_$pattern#14/action");
const $sendFn3 = /*@__PURE__*/ _const("$sendFn", ($scope) => $pattern2($scope, $scope.$sendFn));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _attr_input_value_script($scope, "#input/1"));
function $setup($scope) {
	$sendFn3($scope, $sendFn2($scope));
	$setup__script($scope);
}
const $send__script = _script("__tests__/template.marko_0_send#15", ($scope) => _on($scope["#form/0"], "submit", $scope.send));
const $send = /*@__PURE__*/ _const("send", $send__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _attr($scope["#button/2"], "disabled", $scope.pending));
const $if = /*@__PURE__*/ _if("#text/3", "<p> </p>", "D ", $if_content__setup);
const $input_flash_issues_msg = /*@__PURE__*/ _const("input_flash_issues_msg", ($scope) => {
	$if($scope, $scope.input_flash_issues_msg ? 0 : 1);
	$if_content__input_flash_issues_msg($scope);
});
const $input = ($scope, input) => $input_flash($scope, input.flash);
const $input_flash = ($scope, input_flash) => {
	$input_flash_values($scope, input_flash?.values);
	$input_flash_issues($scope, input_flash?.issues);
};
const $input_flash_values = ($scope, input_flash_values) => $input_flash_values_msg($scope, input_flash_values?.msg);
const $input_flash_issues = ($scope, input_flash_issues) => $input_flash_issues_msg($scope, input_flash_issues?.msg);
const $valueChange = ($scope) => (_new_msg) => $msg($scope, _new_msg);
const $sendFn2 = ($scope) => function() {
	$msg($scope, "");
};
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
_resumed["__tests__/template.marko_0/sendFn2"] = $sendFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

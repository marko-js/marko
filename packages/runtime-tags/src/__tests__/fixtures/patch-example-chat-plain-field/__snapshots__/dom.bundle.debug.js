// template.marko
const $template = "<form method=POST action=/chat><input name=msg><button>Send</button><!></form><!><!>";
const $walks = " D b b%l%c";
const $await_content__$params = ($scope, thread) => _text($scope["#text/0"], thread);
const $placeholder_content = _content_resume("__tests__/template.marko_3*content", "<i>loading</i>");
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<ul> </ul>", "D ");
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_thread = /*@__PURE__*/ _closure_get("input_thread/17", ($scope) => $try_content__await_promise($scope, $scope._.input_thread), "__tests__/template.marko_2_input_thread#0:12/subscribe");
const $try_content__setup = ($scope) => {
	$try_content__input_thread($scope);
	$await_content($scope);
};
const $if_content__input_flash_issues_msg = /*@__PURE__*/ _if_closure("#text/3", 0, ($scope) => _text($scope["#text/0"], $scope._.input_flash_issues_msg), "__tests__/template.marko_1_input_flash_issues_msg#0:11/setup");
const $if_content__setup = $if_content__input_flash_issues_msg;
const $pattern2 = _action_resume(_let("$pattern/13", ($scope) => {
	$send($scope, $scope.$pattern[0]);
	$pending($scope, $scope.$pattern[1]);
}), 0, 1, "__tests__/template.marko_0_$pattern#13/action");
const $send__script = _script("__tests__/template.marko_0_send#14", ($scope) => _on($scope["#form/0"], "submit", $scope.send));
const $send = /*@__PURE__*/ _const("send", $send__script);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _attr($scope["#button/2"], "disabled", $scope.pending));
const $try = /*@__PURE__*/ _try("#text/4", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
function $setup($scope) {
	$pattern2($scope);
	$try($scope);
}
const $input_flash_values_msg = /*@__PURE__*/ _const("input_flash_values_msg", ($scope) => _attr_input_value_default($scope, "#input/1", $scope.input_flash_values_msg));
const $if = /*@__PURE__*/ _if("#text/3", "<p> </p>", "D ", $if_content__setup);
const $input_flash_issues_msg = /*@__PURE__*/ _const("input_flash_issues_msg", ($scope) => {
	$if($scope, $scope.input_flash_issues_msg ? 0 : 1);
	$if_content__input_flash_issues_msg($scope);
});
const $input = ($scope, input) => {
	$input_flash($scope, input.flash);
	$input_thread($scope, input.thread);
};
const $input_flash = ($scope, input_flash) => {
	$input_flash_values($scope, input_flash?.values);
	$input_flash_issues($scope, input_flash?.issues);
};
const $input_flash_values = ($scope, input_flash_values) => $input_flash_values_msg($scope, input_flash_values?.msg);
const $input_flash_issues = ($scope, input_flash_issues) => $input_flash_issues_msg($scope, input_flash_issues?.msg);
const $input_thread__closure = /*@__PURE__*/ _closure($try_content__input_thread);
const $input_thread = /*@__PURE__*/ _const("input_thread", $input_thread__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

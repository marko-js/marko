// template.marko
const $template = "<form method=POST action=/send><input name=msg></form><p> </p><a href=/x>link</a>";
const $walks = " D lD l b";
const $msg = /*@__PURE__*/ _fill_draft("__tests__/template.marko_0_msg#7/fill", "msg/7", ($scope) => {
	_attr_input_value($scope, "#input/1", $scope.msg, $valueChange($scope));
	_text($scope["#text/2"], $scope.msg);
});
const $input_msg = $msg;
const $pattern2 = _action_resume(_let("$pattern/10", ($scope) => $send($scope, $scope.$pattern[0])), ($scope) => $scope.$sendFn, 0, "__tests__/template.marko_0_$pattern#10/action");
const $sendFn3 = /*@__PURE__*/ _const("$sendFn", ($scope) => $pattern2($scope, $scope.$sendFn));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#form/0"], "submit", function(ev) {
		ev.preventDefault();
		$msg($scope, "");
		$scope.send();
	});
	_attr_input_value_script($scope, "#input/1");
	_on($scope["#a/3"], "click", function(ev) {
		ev.preventDefault();
		$msg($scope, "linked");
	});
});
function $setup($scope) {
	$sendFn3($scope, $sendFn2);
	$setup__script($scope);
}
const $send = /*@__PURE__*/ _const("send");
const $input = ($scope, input) => $input_msg($scope, input.msg);
const $valueChange = ($scope) => (_new_msg) => $msg($scope, _new_msg);
function $sendFn2() {
	return new Promise((resolve) => {
		globalThis.settle = resolve;
	});
}
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
_resumed["__tests__/template.marko_0/sendFn2"] = $sendFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

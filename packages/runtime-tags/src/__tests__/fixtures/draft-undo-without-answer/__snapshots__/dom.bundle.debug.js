// template.marko
const $template = "<form><input><button>send</button></form><p> </p><button class=source>source</button>";
const $walks = " D lD l b";
const $msg = /*@__PURE__*/ _draft("msg/5", ($scope) => {
	_attr_input_value($scope, "#input/1", $scope.msg, $valueChange($scope));
	_text($scope["#text/2"], $scope.msg);
});
const $n = /*@__PURE__*/ _let("n/4", ($scope) => $msg($scope, `source ${$scope.n}`));
const $pattern2 = _action_resume(/*@__PURE__*/ _let("$pattern/8", ($scope) => $send($scope, $scope.$pattern[0])), ($scope) => $scope.$sendFn, 0, "__tests__/template.marko_0_$pattern#8/action");
const $sendFn3 = /*@__PURE__*/ _const("$sendFn", ($scope) => $pattern2($scope, $scope.$sendFn));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => {
	_on($scope["#form/0"], "submit", function(ev) {
		ev.preventDefault();
		$scope.send();
	});
	_attr_input_value_script($scope, "#input/1");
	_on($scope["#button/3"], "click", function() {
		$n($scope, +$scope.n + 1);
	});
});
function $setup($scope) {
	$n($scope, 1);
	$sendFn3($scope, $sendFn2($scope));
	$setup__script($scope);
}
const $send = /*@__PURE__*/ _const("send");
const $valueChange = ($scope) => (_new_msg) => $msg($scope, _new_msg);
const $sendFn2 = ($scope) => function() {
	$msg($scope, "");
};
_resumed["__tests__/template.marko_0/valueChange"] = $valueChange;
_resumed["__tests__/template.marko_0/sendFn2"] = $sendFn2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

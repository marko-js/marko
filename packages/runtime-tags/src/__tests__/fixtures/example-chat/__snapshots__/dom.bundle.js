// template.marko
const $msg = /*@__PURE__*/ _draft(11, ($scope) => _attr_input_value($scope, "b", $scope.l, $valueChange($scope)));
const $pattern2 = _action(/*@__PURE__*/ _let(14, ($scope) => {
	$send($scope, $scope.o[0]);
	$pending($scope, $scope.o[1]);
}), ($scope) => $scope.n, 1, "a2");
const $setup__script = _script("a3", ($scope) => _attr_input_value_script($scope, "b"));
const $send__script = _script("a4", ($scope) => _on($scope.a, "submit", $scope.p));
const $send = /*@__PURE__*/ _const(15, $send__script);
const $pending = /*@__PURE__*/ _const(16, ($scope) => _attr($scope.c, "disabled", $scope.q));
const $valueChange = ($scope) => (_new_msg) => $msg($scope, _new_msg);
const $sendFn2 = ($scope) => function() {
	$msg($scope, "");
};
_resumed.a1 = $valueChange;
_resumed.a0 = $sendFn2;

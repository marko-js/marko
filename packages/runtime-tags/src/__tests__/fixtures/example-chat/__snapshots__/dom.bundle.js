// template.marko
const $msg = /*@__PURE__*/ _draft(11, ($scope) => _attr_input_value($scope, "b", $scope.l, $valueChange($scope)));
const $send__script = _script("a4", ($scope) => _on($scope.a, "submit", $scope.o));
const $send = _action(/*@__PURE__*/ _let(14, ($scope) => {
	$send_pending($scope, $scope.o?.pending);
	$send__script($scope);
}), 14, ($scope) => $scope.n, ($_) => $send_pending, "a2");
const $setup__script = _script("a3", ($scope) => _attr_input_value_script($scope, "b"));
const $send_pending = /*@__PURE__*/ _const(15, ($scope) => _attr($scope.c, "disabled", $scope.p));
const $valueChange = ($scope) => (_new_msg) => $msg($scope, _new_msg);
const $sendFn2 = ($scope) => function() {
	$msg($scope, "");
};
_resumed.a1 = $valueChange;
_resumed.a0 = $sendFn2;

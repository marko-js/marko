// template.marko
const $msg = /*@__PURE__*/ _fill_draft("a4", 7, ($scope) => {
	_attr_input_value($scope, "b", $scope.h, $valueChange($scope));
	_text($scope.c, $scope.h);
});
const $pattern2 = _action(_let(10, ($scope) => $send($scope, $scope.k[0])), ($scope) => $scope.j, 0, "a2");
const $setup__script = _script("a3", ($scope) => {
	_on($scope.a, "submit", function(ev) {
		ev.preventDefault();
		$msg($scope, "");
		$scope.l();
	});
	_attr_input_value_script($scope, "b");
	_on($scope.d, "click", function(ev) {
		ev.preventDefault();
		$msg($scope, "linked");
	});
});
const $send = /*@__PURE__*/ _const(11);
const $valueChange = ($scope) => (_new_msg) => $msg($scope, _new_msg);
function $sendFn2() {
	return new Promise((resolve) => {
		globalThis.settle = resolve;
	});
}
_resumed.a1 = $valueChange;
_resumed.a0 = $sendFn2;

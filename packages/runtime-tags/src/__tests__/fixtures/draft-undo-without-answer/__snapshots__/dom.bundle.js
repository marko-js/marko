// template.marko
const $msg = /*@__PURE__*/ _draft(5, ($scope) => {
	_attr_input_value($scope, "b", $scope.f, $valueChange($scope));
	_text($scope.c, $scope.f);
});
const $n = /*@__PURE__*/ _let(4, ($scope) => $msg($scope, `source ${$scope.e}`));
const $pattern2 = _action(/*@__PURE__*/ _let(8, ($scope) => $send($scope, $scope.i[0])), ($scope) => $scope.h, 0, "a2");
const $setup__script = _script("a3", ($scope) => {
	_on($scope.a, "submit", function(ev) {
		ev.preventDefault();
		$scope.j();
	});
	_attr_input_value_script($scope, "b");
	_on($scope.d, "click", function() {
		$n($scope, +$scope.e + 1);
	});
});
const $send = /*@__PURE__*/ _const(9);
const $valueChange = ($scope) => (_new_msg) => $msg($scope, _new_msg);
const $sendFn2 = ($scope) => function() {
	$msg($scope, "");
};
_resumed.a1 = $valueChange;
_resumed.a0 = $sendFn2;

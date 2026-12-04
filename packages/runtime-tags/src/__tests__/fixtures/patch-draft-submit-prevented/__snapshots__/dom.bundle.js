// template.marko
const $msg = /*@__PURE__*/ _fill_draft("a2", 8, ($scope) => {
	_attr_input_value($scope, "b", $scope.i, $valueChange($scope));
	_text($scope.d, $scope.i);
});
const $setup__script = _script("a1", ($scope) => {
	_on($scope.a, "submit", function(ev) {
		ev.preventDefault();
		$msg($scope, "");
	});
	_attr_input_value_script($scope, "b");
});
const $valueChange = ($scope) => (_new_msg) => $msg($scope, _new_msg);
_resumed.a0 = $valueChange;

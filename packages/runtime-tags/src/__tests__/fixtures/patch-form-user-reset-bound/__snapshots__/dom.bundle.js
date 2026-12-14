// template.marko
const $draft = _let(6, ($scope) => {
	_attr_input_value($scope, "a", $scope.g, $valueChange($scope));
	_text($scope.b, $scope.g);
});
const $setup__script = _script("a1", ($scope) => _attr_input_value_script($scope, "a"));
const $valueChange = ($scope) => (_new_draft) => $draft($scope, _new_draft);
_resumed.a0 = $valueChange;

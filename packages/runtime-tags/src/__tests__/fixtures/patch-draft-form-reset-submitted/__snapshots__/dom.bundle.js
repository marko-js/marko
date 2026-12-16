// template.marko
const $note = /*@__PURE__*/ _fill_draft("a2", 5, ($scope) => {
	_attr_input_value($scope, "a", $scope.f, $valueChange($scope));
	_text($scope.b, $scope.f);
});
const $setup__script = _script("a1", ($scope) => _attr_input_value_script($scope, "a"));
const $valueChange = ($scope) => (_new_note) => $note($scope, _new_note);
_resumed.a0 = $valueChange;

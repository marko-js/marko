// tags/check-box.marko
const $input__script$1 = _script("b0", ($scope) => _attrs_script($scope, "a"));
const $input$1 = /*@__PURE__*/ _const(2, ($scope) => {
	_attrs_partial($scope, "a", $scope.c, { type: 1 }, _controllable_input);
	$input__script$1($scope);
});

// tags/text-field.marko
const $input__script = _script("c0", ($scope) => _attrs_script($scope, "a"));
const $input = /*@__PURE__*/ _const(2, ($scope) => {
	_attrs($scope, "a", $scope.c, _controllable_input);
	$input__script($scope);
});

// template.marko
const $input_error__OR__on = /*@__PURE__*/ _or_setup("a4", 11, ($scope) => $input$1($scope.a, {
	name: "on",
	title: $scope.j,
	checked: $scope.k,
	checkedChange: $checkedChange($scope)
}));
const $on = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(10, ($scope) => {
	_text($scope.c, String($scope.k));
	$input_error__OR__on($scope);
}));
const $input_error__OR__title = /*@__PURE__*/ _or_setup("a5", 13, ($scope) => $input($scope.b, {
	name: "title",
	placeholder: $scope.j,
	value: $scope.m,
	valueChange: $valueChange($scope)
}));
const $title = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(12, ($scope) => {
	_text($scope.d, $scope.m);
	$input_error__OR__title($scope);
}));
const $checkedChange = ($scope) => (_new_on) => $on($scope, _new_on);
const $valueChange = ($scope) => (_new_title) => $title($scope, _new_title);
_resumed.a0 = $checkedChange;
_resumed.a1 = $valueChange;

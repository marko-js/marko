// tags/check-box.marko
const $input__script$3 = _script("b0", ($scope) => _attrs_script($scope, "a"));
const $input$3 = /*@__PURE__*/ _const(2, ($scope) => {
	_attrs_partial($scope, "a", $scope.c, { type: 1 }, _controllable_input);
	$input__script$3($scope);
});

// tags/pick-list.marko
const $input__script$2 = _script("c0", ($scope) => _attrs_script($scope, "a"));
const $input$2 = /*@__PURE__*/ _const(2, ($scope) => {
	_attrs_content($scope, "a", $scope.c, _controllable_select);
	$input__script$2($scope);
});

// tags/radio-button.marko
const $input__script$1 = _script("d0", ($scope) => _attrs_script($scope, "a"));
const $input$1 = /*@__PURE__*/ _const(2, ($scope) => {
	_attrs_partial($scope, "a", $scope.c, { type: 1 }, _controllable_input);
	$input__script$1($scope);
});

// tags/text-field.marko
const $input__script = _script("e0", ($scope) => _attrs_script($scope, "a"));
const $input = /*@__PURE__*/ _const(2, ($scope) => {
	_attrs($scope, "a", $scope.c, _controllable_input);
	$input__script($scope);
});

// template.marko
const $picklist_content = /*@__PURE__*/ _content$1("a4", "<option value=new>New</option><option value=old>Old</option><option value=top>Top</option>");
const $for_content__size__OR__value = /*@__PURE__*/ _or_setup("a9", 3, ($scope) => $input$1($scope.a, {
	name: "size",
	value: $scope.c,
	checkedValue: $scope._.s,
	checkedValueChange: $checkedValueChange($scope)
}));
const $for_content__size = /*@__PURE__*/ _for_closure(2, $for_content__size__OR__value, 20);
const $on = /*@__PURE__*/ _fill("a5", /*@__PURE__*/ _let(16, ($scope) => {
	$input$3($scope.a, {
		name: "on",
		checked: $scope.q,
		checkedChange: $checkedChange($scope)
	});
	_text($scope.g, String($scope.q));
}));
const $sort = /*@__PURE__*/ _fill("a6", /*@__PURE__*/ _let(17, ($scope) => {
	$input$2($scope.b, {
		name: "sort",
		value: $scope.r,
		valueChange: $valueChange($scope),
		content: $picklist_content($scope)
	});
	$input($scope.e, {
		name: "shown",
		value: $scope.r
	});
	_text($scope.h, $scope.r);
}));
const $size = /*@__PURE__*/ _fill("a7", /*@__PURE__*/ _let(18, ($scope) => {
	_text($scope.i, $scope.s);
	$for_content__size($scope);
}));
const $seen = _let(19, ($scope) => _text($scope.j, $scope.t));
const $checkedValueChange = ($scope) => (_new_size) => $size($scope._, _new_size);
const $checkedChange = ($scope) => (_new_on) => $on($scope, _new_on);
const $valueChange = ($scope) => (_new_sort) => $sort($scope, _new_sort);
const $valueChange2 = ($scope) => (next) => {
	$seen($scope, next);
};
_resumed.a2 = $checkedValueChange;
_resumed.a0 = $checkedChange;
_resumed.a1 = $valueChange;
_resumed.a3 = $valueChange2;

// tags/session-value.marko
const $value$1 = /*@__PURE__*/ _fill("c1", /*@__PURE__*/ _let(3, ($scope) => _return($scope, $scope.d)));
const $valueChange$2 = ($scope) => function(next) {
	$value$1($scope, next);
};
_resumed.c0 = $valueChange$2;

// tags/draft-value.marko
const $value = /*@__PURE__*/ _fill("b1", /*@__PURE__*/ _let(3, ($scope) => _return($scope, $scope.d)));
const $input_value$1 = $value;
const $valueChange$1 = ($scope) => function(next) {
	if (next !== void 0) $value($scope, next);
};
_resumed.b0 = $valueChange$1;

// tags/text-area.marko
const $input_value__OR__input_valueChange = /*@__PURE__*/ _or_setup("d1", 6, ($scope) => _attr_input_value($scope, "a", $scope.e, $scope.f));
const $input_value = /*@__PURE__*/ _const(4, $input_value__OR__input_valueChange);
const $setup__script = _script("d0", ($scope) => _attr_input_value_script($scope, "a"));

// template.marko
const $error = _var_resume("a1", ($scope, error) => $input_value$1($scope.c, error && error.text || ""));
const $text = _var_resume("a2", ($scope, text) => {
	$input_value($scope.e, text);
	_text($scope.g, text);
	_attr($scope.f, "disabled", !text?.length);
});
const $valueChange = ($scope) => (_new_text) => _var_change($scope.c, _new_text);
_resumed.a0 = $valueChange;

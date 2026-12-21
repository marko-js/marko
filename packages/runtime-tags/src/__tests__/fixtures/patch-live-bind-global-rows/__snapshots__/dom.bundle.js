// tags/stepper.marko
const $clamp__OR__current = /*@__PURE__*/ _or_setup("b5", 10, ($scope) => _attr_input_value($scope, "a", $scope.i, $valueChange$1($scope)));
const $current = /*@__PURE__*/ _fill_let_change("b3", 8, $clamp__OR__current);
const $input_value__OR__input_valueChange = /*@__PURE__*/ _or_setup("b4", 6, ($scope) => $current($scope, $scope.e, $scope.f));
const $input_value = /*@__PURE__*/ _const(4, $input_value__OR__input_valueChange);
const $setup__script = _script("b2", ($scope) => _attr_input_value_script($scope, "a"));
const $valueChange$1 = ($scope) => (_new_current) => $current($scope, $scope.h(_new_current));
const $clamp = ($scope) => (v) => Math.min($scope.d, Number(v));
_resumed.b1 = $valueChange$1;
_resumed[_filled_id("b0 d")] = $clamp;

// template.marko
const $for_content__qty = /*@__PURE__*/ _fill("a3", /*@__PURE__*/ _let(4, ($scope) => $input_value($scope.a, $scope.e)));
const $valueChange = ($scope) => (_new_qty) => $for_content__qty($scope, _new_qty);
_resumed.a0 = $valueChange;

// template.marko
const $if_content__input_type = /*@__PURE__*/ _register("a2", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _attr($scope.a, "type", $scope._.e)));
const $if_content__setup = ($scope) => {
	$if_content__input_type._($scope);
	$if_content__input_v._($scope);
};
const $if_content__input_v = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _attr_input_value_dynamic_default($scope, "a", $scope._.f)));
const $if = /*@__PURE__*/ _if(0, "<form><input></form>", "D ", $if_content__setup);
const $editing = /*@__PURE__*/ _fill("a1", /*@__PURE__*/ _let(6, ($scope) => $if($scope, $scope.g ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$editing($scope, true);
}));

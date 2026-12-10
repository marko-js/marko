// template.marko
const $if_content__input_type = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _attr($scope.a, "type", $scope._.e), "a0");
const $if_content__setup = ($scope) => {
	$if_content__input_type._($scope);
	$if_content__input_v._($scope);
};
const $if_content__input_v = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _attr_input_value_dynamic_default($scope, "a", $scope._.f), "a1");
const $if = /*@__PURE__*/ _if(0, "<form><input></form>", "D ", $if_content__setup);
const $editing = /*@__PURE__*/ _fill_let("a3", 6, ($scope) => $if($scope, $scope.g ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$editing($scope, true);
}));

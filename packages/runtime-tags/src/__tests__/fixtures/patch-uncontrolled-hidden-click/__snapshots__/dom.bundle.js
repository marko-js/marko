// template.marko
const $if_content__input_id = /*@__PURE__*/ _if_closure(0, 0, ($scope) => _attr_input_value($scope, "a", $scope._.e, void 0, _attr_input_value_attribute_default), "a1");
const $if_content__setup__script = _script("a0", ($scope) => _attr_input_value_script($scope, "a"));
const $if_content__setup = ($scope) => {
	$if_content__input_id._($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if(0, "<form><input type=hidden name=id></form>", "D ", $if_content__setup);
const $editing = /*@__PURE__*/ _fill_let("a3", 5, ($scope) => $if($scope, $scope.f ? 0 : 1));
const $setup__script = _script("a2", ($scope) => _on($scope.b, "click", function() {
	$editing($scope, true);
}));

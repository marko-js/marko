// template.marko
const $if_content__input_id = /*@__PURE__*/ _register("a3", /*@__PURE__*/ _if_closure(0, 0, ($scope) => _attr_input_value($scope, "a", $scope._.e, void 0, _attr_input_value_attribute_default)));
const $if_content__setup__script = _script("a1", ($scope) => _attr_input_value_script($scope, "a"));
const $if_content__setup = ($scope) => {
	$if_content__input_id._($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if(0, "<form><input type=hidden name=id></form>", "D ", $if_content__setup);
const $editing = /*@__PURE__*/ _fill("a2", /*@__PURE__*/ _let(5, ($scope) => $if($scope, $scope.f ? 0 : 1)));
const $setup__script = _script("a0", ($scope) => _on($scope.b, "click", function() {
	$editing($scope, true);
}));

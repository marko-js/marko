// template.marko
const $template = "<!><!><button class=open>Edit</button>";
const $walks = "b%b b";
const $if_content__input_type = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _attr($scope["#input/0"], "type", $scope._.input_type), "__tests__/template.marko_1_input_type#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_type._($scope);
	$if_content__input_v._($scope);
};
const $if_content__input_v = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _attr_input_value_dynamic_default($scope, "#input/0", $scope._.input_v), "__tests__/template.marko_1_input_v#0:5/setup");
const $if = /*@__PURE__*/ _if("#text/0", "<form><input></form>", "D ", $if_content__setup);
const $editing = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_editing#6/fill", "editing/6", ($scope) => $if($scope, $scope.editing ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$editing($scope, true);
}));
function $setup($scope) {
	$editing($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_type($scope, input.type);
	$input_v($scope, input.v);
};
const $input_type = /*@__PURE__*/ _const("input_type", $if_content__input_type);
const $input_v = /*@__PURE__*/ _const("input_v", $if_content__input_v);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

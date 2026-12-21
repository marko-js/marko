// template.marko
const $template = "<!><!><button class=open>Edit</button>";
const $walks = "b%b b";
const $if_content__input_type = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_type#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _attr($scope["#input/0"], "type", $scope._.input_type)));
const $if_content__setup = ($scope) => {
	$if_content__input_type._($scope);
	$if_content__input_v._($scope);
};
const $if_content__input_v = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_v#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _attr_input_value_dynamic_default($scope, "#input/0", $scope._.input_v)));
const $if = /*@__PURE__*/ _if("#text/0", "<form><input></form>", "D ", $if_content__setup);
const $editing = /*@__PURE__*/ _fill("__tests__/template.marko/fill/editing#1", /*@__PURE__*/ _fill_let("editing/6", ($scope) => $if($scope, $scope.editing ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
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

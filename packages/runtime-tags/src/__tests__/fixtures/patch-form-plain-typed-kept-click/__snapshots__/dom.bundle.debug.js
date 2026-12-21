// template.marko
const $template = "<!><!><button class=open>Edit</button>";
const $walks = "b%b b";
const $if_content__input_post_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_post_title#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _attr_input_value_default($scope, "#input/0", $scope._.input_post_title)));
const $if_content__setup = $if_content__input_post_title;
const $if = /*@__PURE__*/ _if("#text/0", "<form method=post><input name=title></form>", "D ", $if_content__setup);
const $editing = /*@__PURE__*/ _fill("__tests__/template.marko/fill/editing#1", /*@__PURE__*/ _fill_let("editing/6", ($scope) => $if($scope, $scope.editing ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$editing($scope, true);
}));
function $setup($scope) {
	$editing($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_post($scope, input.post);
const $input_post = ($scope, input_post) => $input_post_title($scope, input_post?.title);
const $input_post_title = /*@__PURE__*/ _const("input_post_title", $if_content__input_post_title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

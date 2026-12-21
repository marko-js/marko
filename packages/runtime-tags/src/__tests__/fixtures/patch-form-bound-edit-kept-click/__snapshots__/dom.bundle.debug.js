// template.marko
const $template = "<!><!><p> </p><button class=open>Edit</button>";
const $walks = "b%bD l b";
const $if_content__title = _let("title/2", ($scope) => {
	_attr_input_value($scope, "#input/0", $scope.title, $valueChange($scope));
	_text($scope["#text/1"], $scope.title);
});
const $if_content__input_post_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_post_title#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__title($scope, $scope._.input_post_title)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $if_content__setup = ($scope) => {
	$if_content__input_post_title._($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<form method=post><input name=title></form><h1> </h1>", "D lD ", $if_content__setup);
const $editing = /*@__PURE__*/ _fill("__tests__/template.marko/fill/editing#3", /*@__PURE__*/ _fill_let("editing/7", ($scope) => $if($scope, $scope.editing ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/2"], "click", function() {
	$editing($scope, true);
}));
function $setup($scope) {
	$editing($scope, false);
	$setup__script($scope);
}
const $input_post_title = /*@__PURE__*/ _const("input_post_title", ($scope) => {
	_text($scope["#text/1"], $scope.input_post_title);
	$if_content__input_post_title($scope);
});
const $input = ($scope, input) => $input_post($scope, input.post);
const $input_post = ($scope, input_post) => $input_post_title($scope, input_post?.title);
const $valueChange = ($scope) => (_new_title) => $if_content__title($scope, _new_title);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

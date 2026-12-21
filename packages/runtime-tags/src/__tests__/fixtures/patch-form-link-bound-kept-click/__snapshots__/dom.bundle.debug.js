// template.marko
const $template = "<!><!><a>Next</a><button class=open>Edit</button>";
const $walks = "b%b b b";
const $if_content__title = _let("title/3", ($scope) => {
	_attr_input_value($scope, "#input/0", $scope.title, $valueChange($scope));
	_text($scope["#text/2"], $scope.title);
});
const $if_content__input_post_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_post_title#4", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__title($scope, $scope._.input_post_title)));
const $if_content__setup__script = _script("__tests__/template.marko/effect#2", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $if_content__setup = ($scope) => {
	$if_content__input_post_title._($scope);
	$if_content__input_post_tags._($scope);
	$if_content__setup__script($scope);
};
const $if_content__input_post_tags = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_post_tags#5", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _attr_input_value_default($scope, "#input/1", $scope._.input_post_tags)));
const $if = /*@__PURE__*/ _if("#text/0", "<form method=post><input name=title><input name=tags></form><h1> </h1>", "D b lD ", $if_content__setup);
const $editing = /*@__PURE__*/ _fill("__tests__/template.marko/fill/editing#3", /*@__PURE__*/ _fill_let("editing/9", ($scope) => $if($scope, $scope.editing ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/2"], "click", function() {
	$editing($scope, true);
}));
function $setup($scope) {
	$editing($scope, false);
	$setup__script($scope);
}
const $input_next = ($scope, input_next) => _attr($scope["#a/1"], "href", input_next);
const $input = ($scope, input) => {
	$input_post($scope, input.post);
	$input_next($scope, input.next);
};
const $input_post = ($scope, input_post) => {
	$input_post_title($scope, input_post?.title);
	$input_post_tags($scope, input_post?.tags);
};
const $input_post_title = /*@__PURE__*/ _const("input_post_title", $if_content__input_post_title);
const $input_post_tags = /*@__PURE__*/ _const("input_post_tags", $if_content__input_post_tags);
const $valueChange = ($scope) => (_new_title) => $if_content__title($scope, _new_title);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

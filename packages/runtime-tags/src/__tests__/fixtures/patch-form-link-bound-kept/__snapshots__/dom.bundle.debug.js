// template.marko
const $template = "<form method=post><input name=title><input name=tags></form><h1> </h1><a>Next</a>";
const $walks = "D b lD l b";
const $title = _let("title/10", ($scope) => {
	_attr_input_value($scope, "#input/0", $scope.title, $valueChange($scope));
	_text($scope["#text/2"], $scope.title);
});
const $input_post_title = $title;
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $setup = $setup__script;
const $input_post_tags = /*@__PURE__*/ _const("input_post_tags", ($scope) => _attr_input_value_default($scope, "#input/1", $scope.input_post_tags));
const $input_next = ($scope, input_next) => _attr($scope["#a/3"], "href", input_next);
const $input = ($scope, input) => {
	$input_post($scope, input.post);
	$input_next($scope, input.next);
};
const $input_post = ($scope, input_post) => {
	$input_post_title($scope, input_post?.title);
	$input_post_tags($scope, input_post?.tags);
};
const $valueChange = ($scope) => (_new_title) => $title($scope, _new_title);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

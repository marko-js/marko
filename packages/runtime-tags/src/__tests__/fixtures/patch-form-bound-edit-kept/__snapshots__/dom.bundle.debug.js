// template.marko
const $template = "<form method=post><input name=title></form><h1> </h1><p> </p>";
const $walks = "D lD lD l";
const $title = _let("title/7", ($scope) => {
	_attr_input_value($scope, "#input/0", $scope.title, $valueChange($scope));
	_text($scope["#text/1"], $scope.title);
});
const $input_post_title = ($scope, input_post_title) => {
	_text($scope["#text/2"], input_post_title);
	$title($scope, input_post_title);
};
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _attr_input_value_script($scope, "#input/0"));
const $setup = $setup__script;
const $input = ($scope, input) => $input_post($scope, input.post);
const $input_post = ($scope, input_post) => $input_post_title($scope, input_post?.title);
const $valueChange = ($scope) => (_new_title) => $title($scope, _new_title);
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

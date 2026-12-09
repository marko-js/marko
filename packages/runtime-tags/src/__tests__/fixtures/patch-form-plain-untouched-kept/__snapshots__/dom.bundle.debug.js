// template.marko
const $template = "<form method=post><input name=title></form>";
const $walks = "D l";
const $setup = ($_) => {};
const $input_post_title = /*@__PURE__*/ _const("input_post_title", ($scope) => _attr_input_value_default($scope, "#input/0", $scope.input_post_title));
const $input = ($scope, input) => $input_post($scope, input.post);
const $input_post = ($scope, input_post) => $input_post_title($scope, input_post?.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", 0, $input);

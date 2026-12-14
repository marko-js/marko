// template.marko
const $template = "<dialog><p>Body</p></dialog>";
const $walks = " b";
const $setup = ($_) => {};
const $input_open = /*@__PURE__*/ _const("input_open", ($scope) => _attr_dialog_open_default($scope, "#dialog/0", $scope.input_open));
const $input = ($scope, input) => $input_open($scope, input.open);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", 0, $input);

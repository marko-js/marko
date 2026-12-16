// template.marko
const $template = "<p> </p>";
const $walks = "D l";
const $setup = ($_) => {};
const $d = _fill_draft_resume("__tests__/template.marko_0_d#4/fill", "d/4", ($scope) => _text($scope["#text/0"], $scope.d));
const $input_x = $d;
const $input = ($scope, input) => $input_x($scope, input.x);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", 0, $input);

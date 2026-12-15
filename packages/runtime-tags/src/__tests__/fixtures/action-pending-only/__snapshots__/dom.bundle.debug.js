// template.marko
const $template = "<p> </p>";
const $walks = "D l";
const $pattern2 = /*@__PURE__*/ _action(/*@__PURE__*/ _let("$pattern/1", ($scope) => $pending($scope, $scope.$pattern[1])), 0, 0, 1);
const $pending = /*@__PURE__*/ _const("pending", ($scope) => _text($scope["#text/0"], $scope.pending));
const $setup = $pattern2;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", $setup);

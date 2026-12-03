// template.marko
const $template = "<p> </p>";
const $walks = "D l";
const $busy = /*@__PURE__*/ _action(/*@__PURE__*/ _let("busy/1", ($scope) => $busy_pending($scope, $scope.busy?.pending)), "busy/1", 0, ($_) => $busy_pending);
const $busy_pending = /*@__PURE__*/ _const("busy_pending", ($scope) => _text($scope["#text/0"], $scope.busy_pending));
const $setup = $busy;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "D l", $setup);

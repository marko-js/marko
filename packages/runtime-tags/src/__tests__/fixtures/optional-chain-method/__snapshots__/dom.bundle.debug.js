// template.marko
const $template = "<output> </output><button>toggle</button>";
const $walks = "D l b";
const $nav = /*@__PURE__*/ _let("nav/2", ($scope) => $nav_sent($scope, $scope.nav?.sent));
const $nav_sent = /*@__PURE__*/ _const("nav_sent", ($scope) => _text($scope["#text/0"], $scope.nav_sent?.join("-") ?? "none"));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$nav($scope, $scope.nav ? undefined : { sent: [1, 2] });
}));
function $setup($scope) {
	$nav($scope, undefined);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

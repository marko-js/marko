// template.marko
const $template = "<button>next</button><h1> </h1><textarea></textarea>";
const $walks = " bD l b";
const $title = /*@__PURE__*/ _const("title", ($scope) => {
	_text($scope["#text/1"], $scope.title);
	$draft($scope, $scope.title);
});
const $id = /*@__PURE__*/ _let("id/3", ($scope) => $title($scope, "Post " + $scope.id));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$id($scope, +$scope.id + 1);
}));
function $setup($scope) {
	$id($scope, 1);
	$setup__script($scope);
}
const $draft = ($scope) => _attr_textarea_value_default($scope, "#textarea/2", $scope.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

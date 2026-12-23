// template.marko
const $template = "<button> </button>";
const $walks = " D l";
const $add_getter = /*@__PURE__*/ _hoist("add");
const $actions2 = ($scope, actions) => $add($scope, actions.add);
const $count = /*@__PURE__*/ _let("count/2", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	$actions2($scope, { add: $actions($scope) });
});
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _on($scope["#button/0"], "click", function() {
	$add_getter($scope)(1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $add = /*@__PURE__*/ _const("add", ($scope) => _debug_assert_hoist($scope.add));
const $actions = ($scope) => function(by) {
	$count($scope, $scope.count + by);
};
_resumed["__tests__/template.marko/fn/$actions#0"] = $actions;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

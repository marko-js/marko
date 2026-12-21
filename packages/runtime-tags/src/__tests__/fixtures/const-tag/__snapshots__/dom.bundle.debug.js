// template.marko
const $template = "<div><!><!></div><!>";
const $walks = "D%b%l%b";
const $y_getter = _hoist_resume("__tests__/template.marko/getter/y#0", "y");
const $y2 = /*@__PURE__*/ _const("y", ($scope) => {
	_text($scope["#text/1"], $scope.y());
	_debug_assert_hoist($scope.y);
});
function $setup($scope) {
	_text($scope["#text/2"], typeof $y_getter($scope));
	_text($scope["#text/0"], 1);
	$y2($scope, $y);
}
function $y() {
	return 1;
}
_resumed["__tests__/template.marko/fn/$y#1"] = $y;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

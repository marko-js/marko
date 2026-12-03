// template.marko
const $template = "<div> </div><!>";
const $walks = "D l%b";
const $y_getter = _hoist_resume("__tests__/template.marko_0_y#3/hoist", "y");
const $y = /*@__PURE__*/ _const("y", ($scope) => _debug_assert_hoist($scope.y));
function $setup($scope) {
	_text($scope["#text/1"], $y_getter($scope));
	_text($scope["#text/0"], _id($scope));
	$y($scope, _id($scope));
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

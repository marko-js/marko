// template.marko
const $template = "<dialog></dialog><span> </span>";
const $walks = " bD l";
const $open = /*@__PURE__*/ _let("open/2", ($scope) => {
	_attr_dialog_open($scope, "#dialog/0", $scope.open, $openChange($scope));
	_text($scope["#text/1"], String($scope.open));
});
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _attr_dialog_open_script($scope, "#dialog/0"));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $openChange = ($scope) => (_new_open) => $open($scope, _new_open);
_resumed["__tests__/template.marko/fn/$openChange#0"] = $openChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

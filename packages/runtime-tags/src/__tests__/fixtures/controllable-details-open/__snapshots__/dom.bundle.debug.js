// template.marko
const $template = "<details><summary></summary></details><span> </span>";
const $walks = " bD l";
const $open = /*@__PURE__*/ _let("open/2", ($scope) => {
	_attr_details_open($scope, "#details/0", $scope.open, $openChange($scope));
	_text($scope["#text/1"], String($scope.open));
});
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => _attr_details_open_script($scope, "#details/0"));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $openChange = ($scope) => (_new_open) => $open($scope, _new_open);
_resumed["__tests__/template.marko/fn/$openChange#0"] = $openChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

// template.marko
const $template = "<select multiple><option value=0></option><option value=1></option><option value=2></option></select><span> </span><button>Reset</button>";
const $walks = " bD l b";
const $selected = /*@__PURE__*/ _let("selected/3", ($scope) => {
	_attr_select_value($scope, "#select/0", $scope.selected, $valueChange($scope));
	_text($scope["#text/1"], $scope.selected);
});
const $setup__script = _script("__tests__/template.marko/effect#1", ($scope) => {
	_attr_select_value_script($scope, "#select/0");
	_on($scope["#button/2"], "click", function() {
		$selected($scope, [1]);
	});
});
function $setup($scope) {
	$selected($scope, [1]);
	$setup__script($scope);
}
const $valueChange = ($scope) => function(v) {
	$selected($scope, v.map((it) => Number(it)));
};
_resumed["__tests__/template.marko/fn/$valueChange#0"] = $valueChange;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

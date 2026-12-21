// template.marko
const $template = "<html><head><title>t</title></head><body><button> </button></body></html>";
const $walks = " DbE n";
const $attrs2__script = _script("__tests__/template.marko/effect/attrs#1", ($scope) => _attrs_script($scope, "#html/0"));
const $attrs2 = /*@__PURE__*/ _const("attrs", ($scope) => {
	_attrs($scope, "#html/0", $scope.attrs);
	$attrs2__script($scope);
});
const $count = /*@__PURE__*/ _let("count/2", ($scope) => {
	_text($scope["#text/1"], $scope.count);
	$attrs2($scope, {
		"data-count": $scope.count,
		onClick: $attrs($scope)
	});
});
function $setup($scope) {
	$count($scope, 0);
}
const $attrs = ($scope) => function() {
	$count($scope, +$scope.count + 1);
};
_resumed["__tests__/template.marko/fn/$attrs#0"] = $attrs;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

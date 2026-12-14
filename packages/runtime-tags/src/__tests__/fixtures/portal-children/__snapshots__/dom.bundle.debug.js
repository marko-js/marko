// template.marko
const $template = "<button id=go>go</button><div id=a></div><div id=list></div>";
const $walks = " b b b";
const $for_content__$params = ($scope, item) => _text($scope["#text/0"], item);
const $if = /*@__PURE__*/ _if("#div/1", "<div>inside</div>");
const $for = /*@__PURE__*/ _for_of_unkeyed("#div/2", "<span> </span>", "D ", 0, $for_content__$params);
const $open = /*@__PURE__*/ _let("open/5", ($scope) => {
	$if($scope, $scope.open ? 0 : 1);
	$for($scope, [$scope.open ? [1, 2] : []]);
});
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	_portal_place($scope, "#a", (el) => $portal($scope, el));
	_portal_place($scope, "#list", (el) => $portal2($scope, el));
	$open($scope, true);
	$setup__script($scope);
}
const $portal = /*@__PURE__*/ _portal("<span>extra</span>");
const $portal2 = /*@__PURE__*/ _portal("<b>after</b>");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

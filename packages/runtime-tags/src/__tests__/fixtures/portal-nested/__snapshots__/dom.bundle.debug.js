// template.marko
const $template = "<div id=a></div><!><button id=go>toggle</button>";
const $walks = "b%b b";
const $portal_content4__portal = /*@__PURE__*/ _portal("<em>two</em>");
const $portal_content4__setup = ($scope) => $portal_content4__portal($scope, document.body);
const $portal_content__portal = /*@__PURE__*/ _portal("<span>two</span>");
const $portal_content__setup = ($scope) => _portal_place($scope, "#a", (el) => $portal_content__portal($scope, el));
const $if_content__portal = /*@__PURE__*/ _portal("<span>one</span>", 0, $portal_content__setup);
const $if_content__setup = ($scope) => {
	_portal_place($scope, "#a", (el) => $if_content__portal($scope, el));
	_portal_place($scope, "#a", (el) => $if_content__portal2($scope, el));
};
const $if_content__portal2 = /*@__PURE__*/ _portal("<span>three</span>");
const $if = /*@__PURE__*/ _if("#text/0", 0, 0, $if_content__setup);
const $open = /*@__PURE__*/ _let("open/4", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$portal($scope, document.body);
	$portal2($scope, document.body);
	$open($scope, true);
	$setup__script($scope);
}
const $portal = /*@__PURE__*/ _portal("<em>one</em>", 0, $portal_content4__setup);
const $portal2 = /*@__PURE__*/ _portal("<em>three</em>");
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

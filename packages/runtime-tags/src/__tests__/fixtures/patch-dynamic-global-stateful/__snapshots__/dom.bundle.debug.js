// card.marko
const $template$1 = "<em> </em>";
const $walks$1 = "D l";
const $setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/card.marko/global/$global_brand#0", ($scope) => _text($scope["#text/0"], $scope.$global.brand), "brand");
const $setup$1 = $setup__$global_brand;
var card_default = /*@__PURE__*/ _template("__tests__/card.marko", $template$1, "D l", $setup$1);

// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $on = /*@__PURE__*/ _fill("__tests__/template.marko/fill/on#1", /*@__PURE__*/ _fill_let("on/2", ($scope) => $dynamicTag($scope, $scope.on ? card_default : null)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$on($scope, !$scope.on);
}));
function $setup($scope) {
	$on($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

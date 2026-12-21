// tags/card.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, "D%l", 0, $input);

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $card_content__unit = /*@__PURE__*/ _closure_get("unit/2", ($scope) => _text($scope["#text/0"], $scope._._.unit), ($scope) => $scope._._);
const $card_content__setup = $card_content__unit;
const $card_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<em> </em>", "D ", $card_content__setup);
const $if_content2__setup = ($scope) => $input_content_direct($scope["#childScope/0"], $card_content($scope));
const $if_content__unit = /*@__PURE__*/ _const("unit");
const $if_content__if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $if_content2__setup);
const $if_content__setup__$global_flag = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_flag#3", ($scope) => $if_content__if($scope, $scope.$global.flag ? 0 : 1), "flag");
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, "km");
	$if_content__setup__$global_flag($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

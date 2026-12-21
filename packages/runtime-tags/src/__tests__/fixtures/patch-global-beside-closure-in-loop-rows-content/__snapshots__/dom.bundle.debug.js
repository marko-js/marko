// tags/wrap.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input = ($scope, input) => $input_content($scope, input.content);
var wrap_default = /*@__PURE__*/ _template("__tests__/tags/wrap.marko", $template$1, "D%l", 0, $input);

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $wrap_content__unit__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#3", /*@__PURE__*/ _global_or(1, ($scope) => _text($scope["#text/0"], _debug_global_read($scope.$global, "brand") + $scope._._.unit)), "brand");
const $wrap_content__unit = /*@__PURE__*/ _closure_get("unit/2", $wrap_content__unit__$global_brand, ($scope) => $scope._._);
const $wrap_content__setup = $wrap_content__unit;
const $wrap_content = /*@__PURE__*/ _content("__tests__/template.marko/content#1", "<em> </em>", "D ", $wrap_content__setup);
const $for_content__setup = ($scope) => $input_content_direct($scope["#childScope/0"], $wrap_content($scope));
const $if_content__unit = /*@__PURE__*/ _const("unit");
const $if_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $for_content__setup);
const $if_content__setup = ($scope) => {
	$if_content__unit($scope, "km");
	$if_content__for($scope, [[1, 2]]);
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

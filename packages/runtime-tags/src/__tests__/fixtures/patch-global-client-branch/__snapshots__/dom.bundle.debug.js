// template.marko
const $template = "<main><button>t</button><!></main>";
const $walks = "D b%l";
const $if_content__input_name__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#2", /*@__PURE__*/ _global_or(2, ($scope) => _text($scope["#text/1"], $scope._.input_name + ":" + _debug_global_read($scope.$global, "brand"))), "brand");
const $if_content__input_name = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_name#4", /*@__PURE__*/ _if_closure("#text/1", 0, $if_content__input_name__$global_brand));
const $if_content__setup__$global_brand = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_brand#3", ($scope) => _text($scope["#text/0"], $scope.$global.brand), "brand");
const $if_content__setup = ($scope) => {
	$if_content__input_name._($scope);
	$if_content__setup__$global_brand($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", "<p> </p><b> </b>", "D lD ", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_name($scope, input.name);
const $input_name = /*@__PURE__*/ _const("input_name", $if_content__input_name);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

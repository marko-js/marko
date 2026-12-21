// tags/gm/index.marko
const $template$1 = "<p></p>";
const $walks$1 = " b";
const $setup$1 = ($_) => {};
const $z__$global_mark = /*@__PURE__*/ _fill_global("__tests__/tags/gm/index.marko/global/$global_mark#1", /*@__PURE__*/ _global_or(6, ($scope) => _attr($scope["#p/0"], "data-z", $scope.z + _debug_global_read($scope.$global, "mark"))), "mark");
const $z = /*@__PURE__*/ _const("z", $z__$global_mark);
const $input_v__$global_flag = /*@__PURE__*/ _fill_global("__tests__/tags/gm/index.marko/global/$global_flag#0", /*@__PURE__*/ _global_or(4, ($scope) => $z($scope, $scope.input_v + _debug_global_read($scope.$global, "flag"))), "flag");
const $input_v = /*@__PURE__*/ _const("input_v", $input_v__$global_flag);
const $input = ($scope, input) => $input_v($scope, input.v);
var gm_default = /*@__PURE__*/ _template("__tests__/tags/gm/index.marko", $template$1, " b", 0, $input);

// template.marko
const $template = "<main><!><button>t</button></main>";
const $walks = "D%b l";
const $if_content__setup = ($scope) => $input_v($scope["#childScope/0"], "a");
const $if = /*@__PURE__*/ _if("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b"), $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#1", /*@__PURE__*/ _fill_let("open/2", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

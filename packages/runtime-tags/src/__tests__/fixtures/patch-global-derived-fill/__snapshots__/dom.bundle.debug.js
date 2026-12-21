// template.marko
const $template = "<button>inc</button><!><!>";
const $walks = " b%c";
const $if_content__greeting = /*@__PURE__*/ _register("__tests__/template.marko/setup/greeting#3", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/0"], $scope._.greeting)));
const $if_content__setup = ($scope) => {
	$if_content__greeting._($scope);
	$if_content__count._($scope);
};
const $if_content__count = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _text($scope["#text/1"], $scope._.count));
const $greeting = /*@__PURE__*/ _const("greeting", $if_content__greeting);
const $input_name__$global_prefix = /*@__PURE__*/ _fill_global("__tests__/template.marko/global/$global_prefix#1", /*@__PURE__*/ _global_or(5, ($scope) => $greeting($scope, _debug_global_read($scope.$global, "prefix") + ":" + $scope.input_name)), "prefix");
const $input_name = /*@__PURE__*/ _const("input_name", $input_name__$global_prefix);
const $if = /*@__PURE__*/ _if("#text/1", "<span><!> <!></span>", "D%c%", $if_content__setup);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#2", /*@__PURE__*/ _fill_let("count/7", ($scope) => {
	$if($scope, $scope.count < 2 ? 0 : 1);
	$if_content__count($scope);
}));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_name($scope, input.name);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

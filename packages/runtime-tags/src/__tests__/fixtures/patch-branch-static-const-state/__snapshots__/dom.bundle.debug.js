// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $if_content__count__OR__alias = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/count+alias#3", 2, ($scope) => _text($scope["#text/0"], $scope.base + $scope._.count));
const $if_content__count = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__count__OR__alias);
const $if_content__base = /*@__PURE__*/ _const("base", $if_content__count__OR__alias);
const $if_content__setup = ($scope) => {
	$if_content__count._($scope);
	$if_content__base($scope, 10 * 2);
};
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/5", $if_content__count));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => $input_show($scope, input.show);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

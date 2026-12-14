// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $if = /*@__PURE__*/ _if("#text/0", "<p>over</p>");
const $count__OR__input_min = /*@__PURE__*/ _or(6, ($scope) => $if($scope, $scope.count > $scope.min ? 0 : 1), "__tests__/template.marko_0_count#4_min#5/setup");
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#4/fill", "count/4", $count__OR__input_min);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, $scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 1);
	$setup__script($scope);
}
const $min = /*@__PURE__*/ _const("min", $count__OR__input_min);
const $input = ($scope, input) => $min($scope, input.min);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

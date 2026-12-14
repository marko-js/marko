// helper.ts
function coin() {
	return 1;
}

// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $if = /*@__PURE__*/ _if("#text/0", "<p>win</p>");
const $input_min__OR__count = /*@__PURE__*/ _or(6, ($scope) => $if($scope, $scope.count > $scope.input_min && coin() > .5 ? 0 : 1), "__tests__/template.marko_0_input_min#4_count#5/setup");
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#5/fill", "count/5", $input_min__OR__count);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, $scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_min = /*@__PURE__*/ _const("input_min", $input_min__OR__count);
const $input = ($scope, input) => $input_min($scope, input.min);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

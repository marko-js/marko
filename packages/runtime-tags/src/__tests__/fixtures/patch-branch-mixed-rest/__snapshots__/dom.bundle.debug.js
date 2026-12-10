// template.marko
const $template = "<main><div> </div><!><button>+</button></main>";
const $walks = "E l%b l";
const $if = /*@__PURE__*/ _if("#text/1", "<p>ok</p>");
const $count__OR__rest = /*@__PURE__*/ _or(8, ($scope) => $if($scope, $scope.rest && $scope.count > 1 ? 0 : 1), "__tests__/template.marko_0_count#5_rest#7/setup");
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#5/fill", "count/5", $count__OR__rest);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$count($scope, $scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $known = ($scope, known) => _text($scope["#text/0"], known);
const $rest = /*@__PURE__*/ _const("rest", $count__OR__rest);
const $input = ($scope, input) => {
	$rest($scope, (({ known, ...rest }) => rest)(input));
	$known($scope, input.known);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

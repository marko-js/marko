// template.marko
const $template = "<main><div> </div><!><button>+</button></main>";
const $walks = "E l%b l";
const $if = /*@__PURE__*/ _if("#text/1", "<p>ok</p>");
const $count__OR__rest = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/count+rest#2", 8, ($scope) => $if($scope, $scope.rest && $scope.count > 1 ? 0 : 1));
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/5", $count__OR__rest));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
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

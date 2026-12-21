// template.marko
const $template = "<main><div> </div><!><button>+</button></main>";
const $walks = "E l%b l";
const $if_content__input_html = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_html#2", /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => _html($scope, $scope._.input_html, "#text/0")));
const $if_content__setup = $if_content__input_html;
const $if = /*@__PURE__*/ _if("#text/1", "<p> </p>", "D ", $if_content__setup);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/6", ($scope) => $if($scope, $scope.count ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_html = /*@__PURE__*/ _const("input_html", ($scope) => {
	_html($scope, $scope.input_html, "#text/0");
	$if_content__input_html($scope);
});
const $input = ($scope, input) => $input_html($scope, input.html);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

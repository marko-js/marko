// template.marko
const $template = "<div></div>";
const $walks = " b";
const $else_content__clickCount = /*@__PURE__*/ _if_closure("#div/0", 1, ($scope) => _text($scope["#text/0"], $scope._.clickCount));
const $else_content__setup = $else_content__clickCount;
const $if_content__clickCount = /*@__PURE__*/ _if_closure("#div/0", 0, ($scope) => _text($scope["#text/1"], $scope._.clickCount));
const $if_content__setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$clickCount($scope._, +$scope._.clickCount + 1);
}));
const $if_content__setup = ($scope) => {
	$if_content__clickCount._($scope);
	$if_content__setup__script($scope);
};
const $if = /*@__PURE__*/ _if("#div/0", "<button> </button>", " D ", $if_content__setup, "<span>The button was clicked <!> times.</span>", "Db%", $else_content__setup);
const $clickCount = /*@__PURE__*/ _let("clickCount/1", ($scope) => {
	$if($scope, $scope.clickCount < 3 ? 0 : 1);
	$if_content__clickCount($scope);
	$else_content__clickCount($scope);
});
function $setup($scope) {
	$clickCount($scope, 0);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, " b", $setup);

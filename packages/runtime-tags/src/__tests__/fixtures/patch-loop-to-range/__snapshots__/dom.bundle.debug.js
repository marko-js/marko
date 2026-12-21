// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $for_content__setup = ($scope) => _text($scope["#text/0"], $scope["#LoopKey"]);
const $for = /*@__PURE__*/ _for_to("#text/0", "<span> </span>", "D ", $for_content__setup);
const $input_from__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_from+count#2", 6, ($scope) => $for($scope, [$scope.count, $scope.input_from]));
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/5", $input_from__OR__count));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, $scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 1);
	$setup__script($scope);
}
const $input_from = /*@__PURE__*/ _const("input_from", $input_from__OR__count);
const $input = ($scope, input) => $input_from($scope, input.from);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

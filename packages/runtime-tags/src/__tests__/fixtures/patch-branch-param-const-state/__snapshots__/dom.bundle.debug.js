// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $if_content__count__OR__label = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/count+label#5", 2, ($scope) => _text($scope["#text/0"], $scope.label + " #" + $scope._.count));
const $if_content__label = /*@__PURE__*/ _const("label", $if_content__count__OR__label);
const $if_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__label($scope, "[" + $scope._.input_title + "]")));
const $if_content__setup = ($scope) => {
	$if_content__input_title._($scope);
	$if_content__count._($scope);
};
const $if_content__count = /*@__PURE__*/ _register("__tests__/template.marko/setup/count#4", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__count__OR__label));
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#1", /*@__PURE__*/ _fill_let("count/6", $if_content__count));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_title($scope, input.title);
};
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

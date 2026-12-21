// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $if_content__input_title__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_title+count#8", 1, ($scope) => _text($scope["#text/0"], $scope._._.input_title + "@" + $scope._._.count));
const $if_content__input_title = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_title#1", "input_title/9", $if_content__input_title__OR__count, ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_title#7", 0);
const $if_content__setup = ($scope) => {
	$if_content__input_title($scope);
	$if_content__count($scope);
};
const $if_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#2", "count/10", $if_content__input_title__OR__count, ($scope) => $scope._._);
const $else_content__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content__setup);
const $else_content__input_inner = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_inner#5", /*@__PURE__*/ _if_closure("#text/0", 1, ($scope) => $else_content__if($scope, $scope._.input_inner ? 0 : 1)));
const $else_content__setup = $else_content__input_inner;
const $count__closure = /*@__PURE__*/ _closure($if_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#3", /*@__PURE__*/ _fill_let("count/7", $count__closure));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", "<p>shown</p>", 0, 0, "<!><!><!>", "b%", $else_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_inner($scope, input.inner);
	$input_title($scope, input.title);
};
const $input_inner = /*@__PURE__*/ _const("input_inner", $else_content__input_inner);
const $input_title__closure = /*@__PURE__*/ _closure($if_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $for_content__input_suffix__OR__count = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_suffix+count#11", 1, ($scope) => _text($scope["#text/0"], $scope["#LoopKey"] + ":" + $scope._._._.input_suffix + "@" + $scope._._._.count));
const $for_content__input_suffix = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_suffix#2", "input_suffix/11", $for_content__input_suffix__OR__count, ($scope) => $scope._._._, "__tests__/template.marko/subscribers/input_suffix#10", 0);
const $for_content__setup = ($scope) => {
	$for_content__input_suffix($scope);
	$for_content__count($scope);
};
const $for_content__count = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/count#3", "count/12", $for_content__input_suffix__OR__count, ($scope) => $scope._._._);
const $if_content2__for = /*@__PURE__*/ _for_of("#text/0", "<p> </p>", "D ", $for_content__setup);
const $if_content2__input_items = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_items#1", "input_items/10", ($scope) => $if_content2__for($scope, [$scope._._.input_items, (item) => item]), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_items#8", 0);
const $if_content2__setup = $if_content2__input_items;
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content2__setup);
const $if_content__input_inner = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_inner#6", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__if($scope, $scope._.input_inner ? 0 : 1)));
const $if_content__setup = $if_content__input_inner;
const $count__closure = /*@__PURE__*/ _closure($for_content__count);
const $count = /*@__PURE__*/ _fill("__tests__/template.marko/fill/count#4", /*@__PURE__*/ _fill_let("count/8", $count__closure));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_inner($scope, input.inner);
	$input_items($scope, input.items);
	$input_suffix($scope, input.suffix);
};
const $input_inner = /*@__PURE__*/ _const("input_inner", $if_content__input_inner);
const $input_items__closure = /*@__PURE__*/ _closure($if_content2__input_items);
const $input_items = /*@__PURE__*/ _const("input_items", $input_items__closure);
const $input_suffix__closure = /*@__PURE__*/ _closure($for_content__input_suffix);
const $input_suffix = /*@__PURE__*/ _const("input_suffix", $input_suffix__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// tags/panel.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = ($_) => {};
const $if_content2__input_a__OR__input_b = /*@__PURE__*/ _or(1, ($scope) => _text($scope["#text/0"], $scope._._.input_a + ":" + JSON.stringify($scope._._.input_b)), "__tests__/tags/panel.marko_2_input_a#0:4_input_b#0:5/setup");
const $if_content2__input_a = /*@__PURE__*/ _closure_get("input_a/7", $if_content2__input_a__OR__input_b, "__tests__/tags/panel.marko_2_input_a#0:4/subscribe", ($scope) => $scope._._, "__tests__/tags/panel.marko_0_input_a#4/subscribers", 0);
const $if_content2__setup = ($scope) => {
	$if_content2__input_a($scope);
	$if_content2__input_b($scope);
};
const $if_content2__input_b = /*@__PURE__*/ _closure_get("input_b/8", $if_content2__input_a__OR__input_b, "__tests__/tags/panel.marko_2_input_b#0:5/subscribe", ($scope) => $scope._._, "__tests__/tags/panel.marko_0_input_b#5/subscribers", 0);
const $if_content__if = /*@__PURE__*/ _if("#span/0", "<i> </i>", "D ", $if_content2__setup);
const $if_content__input_show = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__if($scope, $scope._.input_show ? 0 : 1), "__tests__/tags/panel.marko_1_input_show#0:3/setup");
const $if_content__setup = $if_content__input_show;
const $if = /*@__PURE__*/ _if("#text/0", "<span></span>", " ", $if_content__setup);
const $input_show$1 = /*@__PURE__*/ _const("input_show", ($scope) => {
	$if($scope, $scope.input_show ? 0 : 1);
	$if_content__input_show($scope);
});
const $input$1 = ($scope, input) => {
	$input_show$1($scope, input.show);
	$input_a($scope, input.a);
	$input_b($scope, input.b);
};
const $input_a__closure = /*@__PURE__*/ _closure($if_content2__input_a);
const $input_a = /*@__PURE__*/ _const("input_a", $input_a__closure);
const $input_b__closure = /*@__PURE__*/ _closure($if_content2__input_b);
const $input_b = /*@__PURE__*/ _const("input_b", $input_b__closure);
var panel_default = /*@__PURE__*/ _template("__tests__/tags/panel.marko", $template$1, "b%c", 0, $input$1);

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button>+</button>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)("b%c");
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#6/fill", "count/6", ($scope) => $input_a($scope["#childScope/0"], $scope.count));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$count($scope, +$scope.count + 1);
}));
function $setup($scope) {
	$count($scope, 0);
	$setup__script($scope);
}
const $input_x = ($scope, input_x) => $input_b($scope["#childScope/0"], { value: input_x });
const $input_show = ($scope, input_show) => $input_show$1($scope["#childScope/0"], input_show);
const $input = ($scope, input) => {
	$input_x($scope, input.x);
	$input_show($scope, input.show);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

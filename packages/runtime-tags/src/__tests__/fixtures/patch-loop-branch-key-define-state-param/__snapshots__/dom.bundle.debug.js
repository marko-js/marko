// template.marko
const $Pick_content__walks = "b%c";
const $Pick_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<button>next</button>`)($Pick_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b`)($Pick_content__walks);
const $if_content__item = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.item), "__tests__/template.marko_3_item#2:2/setup");
const $if_content__setup = $if_content__item;
const $for_content__if = /*@__PURE__*/ _if("#text/0", "<b> </b>", "D ", $if_content__setup);
const $for_content__sel = /*@__PURE__*/ _for_selector("#text/0", "sel", ($scope) => $for_content__if($scope, $scope["#LoopKey"] === $scope._.sel ? 0 : 1), "__tests__/template.marko_2_sel#1:3/setup");
const $for_content__setup = $for_content__sel;
const $for_content__item = /*@__PURE__*/ _const("item", $if_content__item);
const $for_content__$params = $for_content__item;
const $Pick_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $Pick_content__input_items = /*@__PURE__*/ _closure_get("input_items/6", ($scope) => $Pick_content__for($scope, [$scope._.input_items]), "__tests__/template.marko_1_input_items#0:4/subscribe");
const $Pick_content__setup = $Pick_content__input_items;
const $Pick_content__tag_input_sel = /*@__PURE__*/ _const("sel", $for_content__sel);
const $Pick_content__$params = ($scope, $params2) => $Pick_content__$temp($scope, $params2[0]);
const $Pick_content__$temp = ($scope, $temp) => $Pick_content__tag_input_sel($scope, $temp.sel);
const $sel = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_sel#5/fill", "sel/5", ($scope) => $Pick_content__tag_input_sel($scope["#childScope/0"], $scope.sel));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$sel($scope, +$scope.sel + 1);
}));
function $setup($scope) {
	$scope["#childScope/0"]._ = $scope;
	$Pick_content__setup($scope["#childScope/0"]);
	$sel($scope, 0);
	$setup__script($scope);
}
const $input = ($scope, input) => $input_items($scope, input.items);
const $input_items__closure = /*@__PURE__*/ _closure($Pick_content__input_items);
const $input_items = /*@__PURE__*/ _const("input_items", $input_items__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

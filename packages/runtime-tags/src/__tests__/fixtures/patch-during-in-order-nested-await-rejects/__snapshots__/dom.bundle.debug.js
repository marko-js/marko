// template.marko
const $template = "<button>toggle</button><!><!>";
const $walks = " b%c";
const $await_content2__$params = ($scope, n) => _text($scope["#text/0"], n);
const $await_content2 = /*@__PURE__*/ _await_content("#text/1", "<em> </em>", "D ");
const $await_content__await_promise = /*@__PURE__*/ _await_promise("#text/1", $await_content2__$params);
const $await_content__input_inner = /*@__PURE__*/ _closure_get("input_inner/8", ($scope) => $await_content__await_promise($scope, $scope._._.input_inner), "__tests__/template.marko_2_input_inner#0:5/subscribe", ($scope) => $scope._._, "__tests__/template.marko_0_input_inner#5/subscribers", 0);
const $await_content__setup = ($scope) => {
	$await_content__input_inner($scope);
	$await_content2($scope);
};
const $await_content__$params = ($scope, a) => _text($scope["#text/0"], a);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<b> </b><!><!>", "D l%", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $if_content__input_outer = /*@__PURE__*/ _if_closure("#text/1", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_outer), "__tests__/template.marko_1_input_outer#0:4/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_outer._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/1", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#6/fill", "open/6", ($scope) => $if($scope, $scope.open ? 0 : 1));
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/0"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_outer($scope, input.outer);
	$input_inner($scope, input.inner);
};
const $input_outer = /*@__PURE__*/ _const("input_outer", $if_content__input_outer);
const $input_inner__closure = /*@__PURE__*/ _closure($await_content__input_inner);
const $input_inner = /*@__PURE__*/ _const("input_inner", $input_inner__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

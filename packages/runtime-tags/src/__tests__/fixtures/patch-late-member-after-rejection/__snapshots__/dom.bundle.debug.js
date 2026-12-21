// template.marko
const $template = "<!><!><button>t</button><!><!>";
const $walks = "b%b b%c";
function boom(message) {
	throw new Error(message);
}
const $if_content3__setup = ($scope) => _text($scope["#text/0"], boom("client"));
const $if_content2__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content3__setup);
const $if_content2__x = _fill_resume("__tests__/template.marko/fill/x#7", /*@__PURE__*/ _fill_let("x/1", ($scope) => $if_content2__if($scope, $scope.x ? 0 : 1)));
const $if_content2__setup = ($scope) => $if_content2__x($scope, true);
const $await_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/10", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#5", 0);
const $await_content__setup = $await_content__input_label;
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span>", "D ", $await_content__setup);
const $if_content__await_promise = /*@__PURE__*/ _await_promise("#text/0");
const $if_content__input_outer = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_outer#3", /*@__PURE__*/ _if_closure("#text/2", 0, ($scope) => $if_content__await_promise($scope, $scope._.input_outer)));
const $if_content__setup = ($scope) => {
	$if_content__input_outer._($scope);
	$await_content($scope);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content2__setup);
const $input_fail = ($scope, input_fail) => $if($scope, input_fail ? 0 : 1);
const $if2 = /*@__PURE__*/ _if("#text/2", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/8", ($scope) => $if2($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, true);
	$setup__script($scope);
}
const $input = ($scope, input) => {
	$input_fail($scope, input.fail);
	$input_outer($scope, input.outer);
	$input_label($scope, input.label);
};
const $input_outer = /*@__PURE__*/ _const("input_outer", $if_content__input_outer);
const $input_label__closure = /*@__PURE__*/ _closure($await_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

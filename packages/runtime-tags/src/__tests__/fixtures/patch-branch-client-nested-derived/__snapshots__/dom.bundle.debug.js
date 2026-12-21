// template.marko
const $template = "<main><!><button>+</button></main>";
const $walks = "D%b l";
const $if_content2__label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/label#1", "label/8", ($scope) => _text($scope["#text/0"], $scope._._.label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/label#4", 0);
const $if_content2__setup = $if_content2__label;
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<p> </p>", "D ", $if_content2__setup);
const $if_content__show = /*@__PURE__*/ _register("__tests__/template.marko/setup/show#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__if($scope, $scope._.show ? 0 : 1)));
const $if_content__setup = $if_content__show;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/5", ($scope) => $if($scope, $scope.open ? 0 : 1)));
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/1"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$setup__script($scope);
}
const $label__closure = /*@__PURE__*/ _closure($if_content2__label);
const $label = /*@__PURE__*/ _const("label", $label__closure);
const $show = /*@__PURE__*/ _const("show", $if_content__show);
const $input_title = ($scope, input_title) => {
	$label($scope, "t:" + input_title);
	$show($scope, input_title !== "hide");
};
const $input = ($scope, input) => $input_title($scope, input.title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

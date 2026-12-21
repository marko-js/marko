// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $if_content2__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#0", "input_label/7", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#4", 0);
const $if_content2__setup = $if_content2__input_label;
const $if_content__if = /*@__PURE__*/ _if("#text/0", "<span> </span>", "D ", $if_content2__setup);
const $if_content__open = _fill_resume("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/1", ($scope) => $if_content__if($scope, $scope.open ? 0 : 1)));
const $if_content__input_open = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_open#3", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content__open($scope, $scope._.input_open)));
const $if_content__setup = $if_content__input_open;
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_open($scope, input.open);
	$input_label($scope, input.label);
};
const $input_open = /*@__PURE__*/ _const("input_open", $if_content__input_open);
const $input_label__closure = /*@__PURE__*/ _closure($if_content2__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

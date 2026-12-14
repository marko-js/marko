// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content__walks);
const $if_content2__label = /*@__PURE__*/ _closure_get("label/5", ($scope) => _text($scope["#text/0"], $scope._._.label), "__tests__/template.marko_3_label#1:3/subscribe", ($scope) => $scope._._, "__tests__/template.marko_1_label#3/subscribers", 0);
const $if_content2__setup = ($scope) => {
	$if_content2__label($scope);
	$if_content2__suffix($scope);
};
const $if_content2__suffix = /*@__PURE__*/ _closure_get("suffix/6", ($scope) => _text($scope["#text/1"], $scope._._.suffix), "__tests__/template.marko_3_suffix#1:4/subscribe", ($scope) => $scope._._, "__tests__/template.marko_1_suffix#4/subscribers", 0);
const $if_content__if = /*@__PURE__*/ _if("#text/1", "<span><!><!></span>", "D%b%", $if_content2__setup);
const $if_content__open = /*@__PURE__*/ _fill_let("__tests__/template.marko_2_open#2/fill", "open/2", ($scope) => $if_content__if($scope, $scope.open ? 0 : 1));
const $if_content__setup__script = _script("__tests__/template.marko_2", ($scope) => _on($scope["#button/0"], "click", function() {
	$if_content__open($scope, !$scope.open);
}));
const $if_content__setup = ($scope) => {
	$if_content__open($scope, true);
	$if_content__setup__script($scope);
};
const $Panel_content__if = /*@__PURE__*/ _if("#text/0", "<button>toggle</button><!><!>", " b%", $if_content__setup);
const $Panel_content__setup__$global_show = /*@__PURE__*/ _fill_global("__tests__/template.marko_1_$global_show#0:10", ($scope) => $Panel_content__if($scope, $scope.$global.show ? 0 : 1), "show");
const $Panel_content__setup = $Panel_content__setup__$global_show;
const $Panel_content__tag_input_label__closure = /*@__PURE__*/ _closure($if_content2__label);
const $Panel_content__tag_input_label = /*@__PURE__*/ _const("label", $Panel_content__tag_input_label__closure);
const $Panel_content__tag_input_suffix__closure = /*@__PURE__*/ _closure($if_content2__suffix);
const $Panel_content__tag_input_suffix = /*@__PURE__*/ _const("suffix", $Panel_content__tag_input_suffix__closure);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__tag_input_label($scope, $temp.label);
	$Panel_content__tag_input_suffix($scope, $temp.suffix);
};
function $setup($scope) {
	$Panel_content__setup($scope["#childScope/0"]);
	$Panel_content__tag_input_suffix($scope["#childScope/0"], "!");
}
const $input_label = ($scope, input_label) => $Panel_content__tag_input_label($scope["#childScope/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = "<!><!><!><button id=t>toggle</button>";
const $walks = "b%b%b b";
const $if_content2__label = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.label), "__tests__/template.marko_3_label#1:4/setup");
const $if_content2__setup = $if_content2__label;
const $if_content__r = ($scope, r) => _text($scope["#text/2"], r);
const $if_content__setup = ($scope) => {
	$Panel_content__isOpen($scope["#childScope/0"], true);
	$Panel_content__label($scope["#childScope/0"], "k");
	_var($scope, "#childScope/0", $if_content__r);
};
const $Panel_content__if = /*@__PURE__*/ _if("#text/0", "<em> </em>", "D ", $if_content2__setup);
const $Panel_content__isOpen__OR__label__script = _script_patch("__tests__/template.marko_1_isOpen#3_label#4 isOpen label", ($scope) => console.log("effect", $scope.label, $scope.isOpen));
const $Panel_content__isOpen__OR__label = /*@__PURE__*/ _or(5, $Panel_content__isOpen__OR__label__script);
const $Panel_content__isOpen = /*@__PURE__*/ _const("isOpen", ($scope) => {
	$Panel_content__if($scope, $scope.isOpen ? 0 : 1);
	$Panel_content__isOpen__OR__label($scope);
});
const $Panel_content__label = /*@__PURE__*/ _const("label", ($scope) => {
	_return($scope, $scope.label + "!");
	$Panel_content__isOpen__OR__label($scope);
	$if_content2__label($scope);
});
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__isOpen($scope, $temp.isOpen);
	$Panel_content__label($scope, $temp.label);
};
const $Panel_content = _content_resume("__tests__/template.marko_1*content", $Panel_content__template, $Panel_content__walks, 0, /*@__PURE__*/ _debug_return_setup($Panel_content__$params));
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_label__OR__open__OR__Tag = /*@__PURE__*/ _or(12, ($scope) => $dynamicTag($scope, $scope.Tag, ($_) => ({
	isOpen: !$scope.open,
	label: $scope.input_label
})), "__tests__/template.marko_0_input_label#7_open#8_Tag#11/setup", 2);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#8/fill", "open/8", $input_label__OR__open__OR__Tag);
const $Tag = /*@__PURE__*/ _const("Tag", $input_label__OR__open__OR__Tag);
const $input_other__OR__Panel = /*@__PURE__*/ _or(10, ($scope) => $Tag($scope, $scope.input_other ? "div" : $scope.Panel), "__tests__/template.marko_0_input_other#6_Panel#9/setup");
const $Panel = /*@__PURE__*/ _const("Panel", $input_other__OR__Panel);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$Panel($scope, { content: $Panel_content($scope) });
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<b> </b>`)($Panel_content__template), /*@__PURE__*/ ((_w0) => `b0${_w0}&D l`)($Panel_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input_other = /*@__PURE__*/ _const("input_other", $input_other__OR__Panel);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__OR__open__OR__Tag);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_other($scope, input.other);
	$input_label($scope, input.label);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

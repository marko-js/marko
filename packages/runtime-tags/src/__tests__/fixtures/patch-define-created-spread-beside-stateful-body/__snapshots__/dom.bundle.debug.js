// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = "<!><!><!><button>toggle</button>";
const $walks = "b%b%b b";
const $if_content2__label = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.label), "__tests__/template.marko_3_label#2:4/setup");
const $if_content2__setup = $if_content2__label;
const $Panel_content__if = /*@__PURE__*/ _if("#text/0", "<em> </em>", "D ", $if_content2__setup);
const $Panel_content__isOpen = ($scope, isOpen) => $Panel_content__if($scope, isOpen ? 0 : 1);
const $Panel_content__tag_input_label = /*@__PURE__*/ _const("label", $if_content2__label);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__isOpen($scope, $temp.isOpen);
	$Panel_content__tag_input_label($scope, $temp.label);
};
const $Panel_content = _content_resume("__tests__/template.marko_2*content", $Panel_content__template, $Panel_content__walks, 0, $Panel_content__$params);
const $if_content__input_a__OR__input_b = /*@__PURE__*/ _or(3, ($scope) => {
	const $tag_input_spread = {
		...$scope._.input_a,
		...$scope._.input_b
	};
	$Panel_content__isOpen($scope["#childScope/0"], $tag_input_spread.isOpen);
	$Panel_content__tag_input_label($scope["#childScope/0"], $tag_input_spread.label);
}, "__tests__/template.marko_1_input_a#0:6_input_b#0:7/setup");
const $if_content__input_a = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_a__OR__input_b, "__tests__/template.marko_1_input_a#0:6/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_a._($scope);
	$if_content__input_b._($scope);
	const $tag_input_spread3 = {
		isOpen: true,
		...{ label: "x" }
	};
	$Panel_content__isOpen($scope["#childScope/2"], $tag_input_spread3.isOpen);
	$Panel_content__tag_input_label($scope["#childScope/2"], $tag_input_spread3.label);
};
const $if_content__input_b = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => {
	const $tag_input_spread2 = {
		isOpen: true,
		...$scope._.input_b
	};
	$Panel_content__isOpen($scope["#childScope/1"], $tag_input_spread2.isOpen);
	$Panel_content__tag_input_label($scope["#childScope/1"], $tag_input_spread2.label);
	$if_content__input_a__OR__input_b($scope);
}, "__tests__/template.marko_1_input_b#0:7/setup");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_label__OR__open__OR__Tag = /*@__PURE__*/ _or(14, ($scope) => $dynamicTag($scope, $scope.Tag, ($_) => ({
	isOpen: !$scope.open,
	label: $scope.input_label + "!"
})), "__tests__/template.marko_0_input_label#9_open#10_Tag#13/setup", 2);
const $open = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_open#10/fill", "open/10", $input_label__OR__open__OR__Tag);
const $Tag = /*@__PURE__*/ _const("Tag", $input_label__OR__open__OR__Tag);
const $input_other__OR__Panel = /*@__PURE__*/ _or(12, ($scope) => $Tag($scope, $scope.input_other ? "div" : $scope.Panel), "__tests__/template.marko_0_input_other#8_Panel#11/setup");
const $Panel = /*@__PURE__*/ _const("Panel", $input_other__OR__Panel);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$Panel($scope, { content: $Panel_content($scope) });
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0, _w1, _w2) => `<!>${_w0}${_w1}${_w2}<!>`)($Panel_content__template, $Panel_content__template, $Panel_content__template), /*@__PURE__*/ ((_w0, _w1, _w2) => `b/${_w0}&/${_w1}&/${_w2}&b`)($Panel_content__walks, $Panel_content__walks, $Panel_content__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input_other = /*@__PURE__*/ _const("input_other", $input_other__OR__Panel);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__OR__open__OR__Tag);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_a($scope, input.a);
	$input_b($scope, input.b);
	$input_other($scope, input.other);
	$input_label($scope, input.label);
};
const $input_a = /*@__PURE__*/ _const("input_a", $if_content__input_a);
const $input_b = /*@__PURE__*/ _const("input_b", $if_content__input_b);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

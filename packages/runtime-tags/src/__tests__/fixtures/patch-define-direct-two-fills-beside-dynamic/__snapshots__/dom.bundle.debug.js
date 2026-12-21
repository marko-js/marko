// template.marko
const $Panel_content__walks = "b%c";
const $Panel_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><button>toggle</button>`)($Panel_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&%b b`)($Panel_content__walks);
const $if_content__label = /*@__PURE__*/ _register("__tests__/template.marko/setup/label#7", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => _text($scope["#text/0"], $scope._.label)));
const $if_content__setup = $if_content__label;
const $Panel_content__if = /*@__PURE__*/ _if("#text/0", "<em> </em>", "D ", $if_content__setup);
const $Panel_content__isOpen = ($scope, isOpen) => $Panel_content__if($scope, isOpen ? 0 : 1);
const $Panel_content__tag_input_label = /*@__PURE__*/ _const("label", $if_content__label);
const $Panel_content__$params = ($scope, $params2) => $Panel_content__$temp($scope, $params2[0]);
const $Panel_content__$temp = ($scope, $temp) => {
	$Panel_content__isOpen($scope, $temp.isOpen);
	$Panel_content__tag_input_label($scope, $temp.label);
};
const $Panel_content = _content_resume("__tests__/template.marko/content#1", $Panel_content__template, $Panel_content__walks, 0, $Panel_content__$params);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1");
const $input_label__OR__open__OR__Tag = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_label+open+Tag#5", 14, ($scope) => $dynamicTag($scope, $scope.Tag, ($_) => ({
	isOpen: !$scope.open,
	label: $scope.input_label + "!"
})), 2);
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#2", /*@__PURE__*/ _fill_let("open/10", $input_label__OR__open__OR__Tag));
const $Tag = /*@__PURE__*/ _const("Tag", $input_label__OR__open__OR__Tag);
const $input_other__OR__Panel = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_other+Panel#4", 12, ($scope) => $Tag($scope, $scope.input_other ? "div" : $scope.Panel));
const $Panel = /*@__PURE__*/ _const("Panel", $input_other__OR__Panel);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$Panel($scope, { content: $Panel_content($scope) });
	$setup__script($scope);
}
const $input_show__OR__input_label__OR__input_rest = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_show+input_label+input_rest#3", 8, ($scope) => {
	const $tag_input_spread = {
		isOpen: $scope.input_show,
		label: $scope.input_label,
		...$scope.input_rest
	};
	$Panel_content__isOpen($scope["#childScope/0"], $tag_input_spread.isOpen);
	$Panel_content__tag_input_label($scope["#childScope/0"], $tag_input_spread.label);
}, 2);
const $input_show = /*@__PURE__*/ _const("input_show", $input_show__OR__input_label__OR__input_rest);
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$input_show__OR__input_label__OR__input_rest($scope);
	$input_label__OR__open__OR__Tag($scope);
});
const $input_rest = /*@__PURE__*/ _const("input_rest", $input_show__OR__input_label__OR__input_rest);
const $input_other = /*@__PURE__*/ _const("input_other", $input_other__OR__Panel);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_label($scope, input.label);
	$input_rest($scope, input.rest);
	$input_other($scope, input.other);
};
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

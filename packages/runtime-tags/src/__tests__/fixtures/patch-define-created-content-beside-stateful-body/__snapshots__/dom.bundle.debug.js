// template.marko
const $Panel_content2__walks = "b%c";
const $Panel_content2__template = "<!><!><!>";
const $template = "<!><!><!><button>toggle</button>";
const $walks = "b%b%b b";
const $if_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $if_content2__content = /*@__PURE__*/ _register("__tests__/template.marko/setup/content#13", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $if_content2__dynamicTag($scope, $scope._.content)));
const $if_content2__setup = $if_content2__content;
const $Panel_content2__if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%", $if_content2__setup);
const $Panel_content2__isOpen = ($scope, isOpen) => $Panel_content2__if($scope, isOpen ? 0 : 1);
const $Panel_content2__tag_input_content = /*@__PURE__*/ _const("content", $if_content2__content);
const $Panel_content2__$params = ($scope, $params2) => $Panel_content2__$temp($scope, $params2[0]);
const $Panel_content2__$temp = ($scope, $temp) => {
	$Panel_content2__isOpen($scope, $temp.isOpen);
	$Panel_content2__tag_input_content($scope, $temp.content);
};
const $Panel_content2 = _content_resume("__tests__/template.marko/content#5", $Panel_content2__template, $Panel_content2__walks, 0, $Panel_content2__$params);
const $Tag_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#4", "input_label/15", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#11", 1);
const $Tag_content__setup = $Tag_content__input_label;
const $Tag_content = _content_resume("__tests__/template.marko/content#3", "<b><!>!</b>", "D%", $Tag_content__setup);
const $Panel_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#2", "input_label/15", ($scope) => _text($scope["#text/0"], $scope._._.input_label), ($scope) => $scope._._, "__tests__/template.marko/subscribers/input_label#11", 0);
const $Panel_content__setup = $Panel_content__input_label;
const $Panel_content = _content_resume("__tests__/template.marko/content#1", "<em> </em>", "D ", $Panel_content__setup);
const $if_content__input_open = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_open#10", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $Panel_content2__isOpen($scope["#childScope/0"], $scope._.input_open)));
const $if_content__setup = ($scope) => {
	$if_content__input_open._($scope);
	$Panel_content2__tag_input_content($scope["#childScope/0"], $Panel_content($scope));
};
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/1", $Tag_content);
const $open__OR__Tag = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/open+Tag#8", 13, ($scope) => $dynamicTag($scope, $scope.Tag, ($_) => ({ isOpen: !$scope.open })));
const $open = /*@__PURE__*/ _fill("__tests__/template.marko/fill/open#6", /*@__PURE__*/ _fill_let("open/9", $open__OR__Tag));
const $Tag = /*@__PURE__*/ _const("Tag", $open__OR__Tag);
const $input_other__OR__Panel = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_other+Panel#7", 11, ($scope) => $Tag($scope, $scope.input_other ? "div" : $scope.Panel));
const $Panel = /*@__PURE__*/ _const("Panel", $input_other__OR__Panel);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/2"], "click", function() {
	$open($scope, !$scope.open);
}));
function $setup($scope) {
	$open($scope, false);
	$Panel($scope, { content: $Panel_content2($scope) });
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Panel_content2__template), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Panel_content2__walks), $if_content__setup);
const $input_show = ($scope, input_show) => $if($scope, input_show ? 0 : 1);
const $input_other = /*@__PURE__*/ _const("input_other", $input_other__OR__Panel);
const $input = ($scope, input) => {
	$input_show($scope, input.show);
	$input_open($scope, input.open);
	$input_label($scope, input.label);
	$input_other($scope, input.other);
};
const $input_open = /*@__PURE__*/ _const("input_open", $if_content__input_open);
const $input_label__closure = /*@__PURE__*/ _closure($Panel_content__input_label, $Tag_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

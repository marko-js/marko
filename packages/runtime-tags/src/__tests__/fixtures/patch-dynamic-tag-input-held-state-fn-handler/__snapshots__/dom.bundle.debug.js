// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $inputtag_content__input_title = /*@__PURE__*/ _closure_get("input_title/8", ($scope) => _text($scope["#text/0"], $scope._.input_title), "__tests__/template.marko_1_input_title#0:4/subscribe", 0, "__tests__/template.marko_0_input_title#4/subscribers", 0);
const $inputtag_content__setup = $inputtag_content__input_title;
const $inputtag_content = _content_resume("__tests__/template.marko_1*content", " ", " ", $inputtag_content__setup);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0", $inputtag_content);
const $input_tag__OR__inc = /*@__PURE__*/ _or(7, ($scope) => $dynamicTag($scope, $scope.input_tag, ($_) => ({ onClick: $scope.inc })), "__tests__/template.marko_0_input_tag#3_inc#6/setup");
const $inc2 = /*@__PURE__*/ _const("inc", $input_tag__OR__inc);
const $count = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_count#5/fill", "count/5", ($scope) => $inc2($scope, $inc($scope)));
function $setup($scope) {
	$count($scope, 0);
}
const $input_tag = /*@__PURE__*/ _const("input_tag", $input_tag__OR__inc);
const $input = ($scope, input) => {
	$input_tag($scope, input.tag);
	$input_title($scope, input.title);
};
const $input_title__closure = /*@__PURE__*/ _closure($inputtag_content__input_title);
const $input_title = /*@__PURE__*/ _const("input_title", $input_title__closure);
const $inc = ($scope) => () => {
	$count($scope, +$scope.count + 1);
	document.getElementById("out").textContent = "v:" + $scope.count;
};
_resumed["__tests__/template.marko_0/inc"] = $inc;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

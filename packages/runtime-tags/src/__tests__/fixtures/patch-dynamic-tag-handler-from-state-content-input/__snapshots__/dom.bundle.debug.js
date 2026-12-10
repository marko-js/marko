// template.marko
const $Message_content__walks = "%b";
const $Message_content__template = "<!>";
const $Wrap_content2__walks = "b%c";
const $Wrap_content2__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Wrap_content2__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Wrap_content2__walks);
const $Message_content__input_before__OR__input_after = /*@__PURE__*/ _or(5, ($scope) => _text($scope["#text/0"], $scope.input_before + $scope.input_after), "__tests__/template.marko_3_input_before#3_input_after#4/setup");
const $Message_content__input_before = /*@__PURE__*/ _const("input_before", $Message_content__input_before__OR__input_after);
const $Message_content__input_after = /*@__PURE__*/ _const("input_after", $Message_content__input_before__OR__input_after);
const $Message_content__$params = ($scope, $params3) => $Message_content__input($scope, $params3[0]);
const $Message_content__input = ($scope, input) => {
	$Message_content__input_before($scope, input.before);
	$Message_content__input_after($scope, input.after);
};
const $Wrap_content2__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Wrap_content2__as__OR__onClick__OR__content = /*@__PURE__*/ _or(6, ($scope) => $Wrap_content2__dynamicTag($scope, $scope.as, ($_) => ({
	onClick: $scope.onClick,
	content: $scope.content
})), "__tests__/template.marko_2_as#3_onClick#4_content#5/setup", 2);
const $Wrap_content2__as = /*@__PURE__*/ _const("as", $Wrap_content2__as__OR__onClick__OR__content);
const $Wrap_content2__onClick = /*@__PURE__*/ _const("onClick", $Wrap_content2__as__OR__onClick__OR__content);
const $Wrap_content2__content = /*@__PURE__*/ _const("content", $Wrap_content2__as__OR__onClick__OR__content);
const $Wrap_content2__$params = ($scope, $params2) => $Wrap_content2__$temp($scope, $params2[0]);
const $Wrap_content2__$temp = ($scope, $temp) => {
	$Wrap_content2__as($scope, $temp.as);
	$Wrap_content2__onClick($scope, $temp.onClick);
	$Wrap_content2__content($scope, $temp.content);
};
const $Wrap_content__input_after = /*@__PURE__*/ _closure_get("input_after/5", ($scope) => $Message_content__input_after($scope["#childScope/0"], $scope._.input_after), "__tests__/template.marko_1_input_after#0:3/subscribe", 0, "__tests__/template.marko_0_input_after#3/subscribers", 0);
const $Wrap_content__setup = ($scope) => {
	$Wrap_content__input_after($scope);
	$Message_content__input_before($scope["#childScope/0"], "hello");
};
const $Wrap_content = _content_resume("__tests__/template.marko_1*content", $Message_content__template, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($Message_content__walks), $Wrap_content__setup);
const $x = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_x#4/fill", "x/4", ($scope) => $Wrap_content2__onClick($scope["#childScope/0"], $onClick($scope)));
function $setup($scope) {
	$Wrap_content2__content($scope["#childScope/0"], $Wrap_content($scope));
	$Wrap_content2__as($scope["#childScope/0"], "div");
	$x($scope, 1);
}
const $input = ($scope, input) => $input_after($scope, input.after);
const $input_after__closure = /*@__PURE__*/ _closure($Wrap_content__input_after);
const $input_after = /*@__PURE__*/ _const("input_after", $input_after__closure);
const $onClick = ($scope) => function() {
	console.log($x($scope, +$scope.x + 1) - 1);
};
_resumed["__tests__/template.marko_0/onClick"] = $onClick;
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

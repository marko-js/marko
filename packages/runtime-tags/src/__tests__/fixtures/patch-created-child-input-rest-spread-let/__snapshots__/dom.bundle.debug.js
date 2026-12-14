// tags/my-tag.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $startContent_content = _content_resume("__tests__/tags/my-tag.marko_1*content", "default");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_as__OR__input_class__OR__htmlInput__OR__content = /*@__PURE__*/ _or(9, ($scope) => $dynamicTag($scope, $scope.inputAs || "div", ($_) => ({
	...$scope.htmlInput,
	class: ["foo", $scope.inputClass],
	content: $scope.content
})), "__tests__/tags/my-tag.marko_0_inputAs#3_inputClass#4_htmlInput#6_content#8/setup", 3);
const $content = /*@__PURE__*/ _fill_let("__tests__/tags/my-tag.marko_0_content#8/fill", "content/8", $input_as__OR__input_class__OR__htmlInput__OR__content);
const $startContent = $content;
function $setup$1($scope) {
	$startContent($scope, { content: $startContent_content($scope) });
}
const $inputAs = /*@__PURE__*/ _const("inputAs", $input_as__OR__input_class__OR__htmlInput__OR__content);
const $inputClass = /*@__PURE__*/ _const("inputClass", $input_as__OR__input_class__OR__htmlInput__OR__content);
const $htmlInput = /*@__PURE__*/ _const("htmlInput", $input_as__OR__input_class__OR__htmlInput__OR__content);
const $inputContent__script = _script_patch("__tests__/tags/my-tag.marko_0_inputContent#5 inputContent", ($scope) => $content($scope, $scope.inputContent));
const $inputContent = /*@__PURE__*/ _const("inputContent", $inputContent__script);
const $input$1 = ($scope, input) => {
	$htmlInput($scope, (({ as, class: $class, content, ...htmlInput }) => htmlInput)(input));
	$inputAs($scope, input.as);
	$inputClass($scope, input.class);
	$inputContent($scope, input.content);
};
var my_tag_default = /*@__PURE__*/ _template("__tests__/tags/my-tag.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<!><!><button class=id>id</button>";
const $walks = "b%b b";
const $mytag_content = _content_resume("__tests__/template.marko_2*content", "Div");
const $if_content__input_as = /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $inputAs($scope["#childScope/0"], $scope._.input_as), "__tests__/template.marko_1_input_as#0:5/setup");
const $if_content__setup = ($scope) => {
	$if_content__input_as._($scope);
	$if_content__input_title._($scope);
	$if_content__id._($scope);
	$setup$1($scope["#childScope/0"]);
	$inputContent($scope["#childScope/0"], $mytag_content($scope));
	$inputClass($scope["#childScope/0"]);
};
const $if_content__input_title__OR__id = /*@__PURE__*/ _or(1, ($scope) => $htmlInput($scope["#childScope/0"], {
	id: $scope._.id,
	title: $scope._.input_title
}), "__tests__/template.marko_1_input_title#0:6_id#0:7/setup");
const $if_content__input_title = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_title__OR__id, "__tests__/template.marko_1_input_title#0:6/setup");
const $if_content__id = /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_title__OR__id, "__tests__/template.marko_1_id#0:7/setup");
const $id = /*@__PURE__*/ _fill_let("__tests__/template.marko_0_id#7/fill", "id/7", $if_content__id);
const $setup__script = _script("__tests__/template.marko_0", ($scope) => _on($scope["#button/1"], "click", function() {
	$id($scope, $scope.id + "!");
}));
function $setup($scope) {
	$id($scope, "a");
	$setup__script($scope);
}
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_on = ($scope, input_on) => $if($scope, input_on ? 0 : 1);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_as($scope, input.as);
	$input_title($scope, input.title);
};
const $input_as = /*@__PURE__*/ _const("input_as", $if_content__input_as);
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

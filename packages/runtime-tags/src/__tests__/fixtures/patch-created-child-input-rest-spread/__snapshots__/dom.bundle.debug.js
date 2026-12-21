// tags/my-tag.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $startContent_content = _content_resume("__tests__/tags/my-tag.marko/content#1", "default");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_as__OR__input_class__OR__htmlInput__OR__content = /*@__PURE__*/ _or_setup("__tests__/tags/my-tag.marko/setup/inputAs+inputClass+htmlInput+content#3", 9, ($scope) => $dynamicTag($scope, $scope.inputAs || "div", ($_) => ({
	...$scope.htmlInput,
	class: ["foo", $scope.inputClass],
	content: $scope.content
})), 3);
const $content = /*@__PURE__*/ _fill("__tests__/tags/my-tag.marko/fill/content#2", /*@__PURE__*/ _fill_let("content/8", $input_as__OR__input_class__OR__htmlInput__OR__content));
const $startContent = $content;
function $setup$1($scope) {
	$startContent($scope, { content: $startContent_content($scope) });
}
const $inputAs = /*@__PURE__*/ _const("inputAs", $input_as__OR__input_class__OR__htmlInput__OR__content);
const $inputClass = /*@__PURE__*/ _const("inputClass", $input_as__OR__input_class__OR__htmlInput__OR__content);
const $htmlInput = /*@__PURE__*/ _const("htmlInput", $input_as__OR__input_class__OR__htmlInput__OR__content);
const $inputContent__script = _script_patch(_filled_id("__tests__/tags/my-tag.marko/effect/inputContent#0 inputContent"), ($scope) => $content($scope, $scope.inputContent));
const $inputContent = /*@__PURE__*/ _const("inputContent", $inputContent__script);
const $input$1 = ($scope, input) => {
	$htmlInput($scope, (({ as, class: $class, content, ...htmlInput }) => htmlInput)(input));
	$inputAs($scope, input.as);
	$inputClass($scope, input.class);
	$inputContent($scope, input.content);
};
var my_tag_default = /*@__PURE__*/ _template("__tests__/tags/my-tag.marko", $template$1, "b%c", $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
const $mytag_content = _content_resume("__tests__/template.marko/content#0", "Div");
const $if_content__input_as = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_as#2", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $inputAs($scope["#childScope/0"], $scope._.input_as)));
const $if_content__setup = ($scope) => {
	$if_content__input_as._($scope);
	$if_content__input_id._($scope);
	$if_content__input_title._($scope);
	$setup$1($scope["#childScope/0"]);
	$inputContent($scope["#childScope/0"], $mytag_content($scope));
	$inputClass($scope["#childScope/0"]);
};
const $if_content__input_id__OR__input_title = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_id+input_title#5", 1, ($scope) => $htmlInput($scope["#childScope/0"], {
	id: $scope._.input_id,
	title: $scope._.input_title
}));
const $if_content__input_id = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_id#3", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_id__OR__input_title));
const $if_content__input_title = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_title#4", /*@__PURE__*/ _if_closure("#text/0", 0, $if_content__input_id__OR__input_title));
const $if = /*@__PURE__*/ _if("#text/0", /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1), /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c"), $if_content__setup);
const $input_on = ($scope, input_on) => $if($scope, input_on ? 0 : 1);
const $input = ($scope, input) => {
	$input_on($scope, input.on);
	$input_as($scope, input.as);
	$input_id($scope, input.id);
	$input_title($scope, input.title);
};
const $input_as = /*@__PURE__*/ _const("input_as", $if_content__input_as);
const $input_id = /*@__PURE__*/ _const("input_id", $if_content__input_id);
const $input_title = /*@__PURE__*/ _const("input_title", $if_content__input_title);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

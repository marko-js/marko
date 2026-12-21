// template.marko
const $Tag_content__walks = "b%c";
const $Tag_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Tag_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b0${_w0}&b`)($Tag_content__walks);
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $Tag_content2__name__script = _script("__tests__/template.marko/effect/name#2", ($scope) => console.log(_debug_assert_init($scope._, "name")));
const $Tag_content2__name = /*@__PURE__*/ _closure_get("name/3", $Tag_content2__name__script);
const $Tag_content2__setup = $Tag_content2__name;
const $Tag_content2 = /*@__PURE__*/ _content("__tests__/template.marko/content#1", 0, 0, $Tag_content2__setup);
const $Tag_content__dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $Tag_content__input_content = $Tag_content__dynamicTag;
const $Tag_content__setup = ($scope) => _return($scope, "A");
const $Tag_content__$params = ($scope, $params2) => $Tag_content__input($scope, $params2[0]);
const $Tag_content__input = ($scope, input) => $Tag_content__input_content($scope, input.content);
const $name = /*@__PURE__*/ _const("name");
function $setup($scope) {
	$Tag_content__setup($scope["#childScope/0"]);
	$input_content_direct($scope["#childScope/0"], $Tag_content2($scope));
	_var($scope, "#childScope/0", $name);
}
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup);

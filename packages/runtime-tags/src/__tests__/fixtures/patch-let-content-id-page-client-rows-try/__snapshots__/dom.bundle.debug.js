// tags/card.marko
const $template$1 = "<section><!></section>";
const $walks$1 = "D%l";
const $setup$1 = ($_) => {};
const $input_content_direct = /*@__PURE__*/ _dynamic_tag_content("#text/0");
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_content = $dynamicTag;
const $input$1 = ($scope, input) => $input_content($scope, input.content);
var card_default = /*@__PURE__*/ _template("__tests__/tags/card.marko", $template$1, "D%l", 0, $input$1);

// template.marko
const $template = "<button>x</button><!><!>";
const $walks = " b%c";
const $catch_content = _content_resume("__tests__/template.marko/content#4", "error");
const $try_content__field = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/field#3", "field/8", ($scope) => $input_content($scope["#childScope/0"], $scope._.field));
const $try_content__setup = $try_content__field;
const $for_content__try = /*@__PURE__*/ _try("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l"), $try_content__setup, 0, $catch_content);
const $for_content__setup = $for_content__try;
const $for_content__field__closure = /*@__PURE__*/ _closure($try_content__field);
const $for_content__field = /*@__PURE__*/ _const("field", $for_content__field__closure);
const $for_content__$params = $for_content__field;
const $Field_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#2", "input_label/7", ($scope) => _text($scope["#text/2"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#6", 0);
const $Field_content__uid = ($scope, uid) => {
	_attr($scope["#input/0"], "id", uid);
	_attr($scope["#label/1"], "for", uid);
};
const $Field_content__setup = ($scope) => {
	$Field_content__input_label($scope);
	$Field_content__uid($scope, _id($scope));
};
const $Field_content = _content_resume("__tests__/template.marko/content#1", "<input><label> </label>", " b D ", $Field_content__setup);
const $for = /*@__PURE__*/ _for_of_unkeyed("#text/1", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $rows = /*@__PURE__*/ _fill("__tests__/template.marko/fill/rows#5", /*@__PURE__*/ _fill_let("rows/6", ($scope) => $for($scope, [$scope.rows])));
const $Field = ($scope, Field) => $rows($scope, [Field, Field]);
const $setup__script = _script("__tests__/template.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$rows($scope, []);
}));
function $setup($scope) {
	$Field($scope, { content: $Field_content($scope) });
	$setup__script($scope);
}
const $input = ($scope, input) => $input_label($scope, input.label);
const $input_label__closure = /*@__PURE__*/ _closure($Field_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

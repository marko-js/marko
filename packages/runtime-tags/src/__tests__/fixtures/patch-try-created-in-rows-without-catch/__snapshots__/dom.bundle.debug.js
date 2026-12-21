// tags/boom.marko
const $template$1 = "<button> </button>";
const $walks$1 = " D l";
function fail(label) {
	throw new Error("boom " + label);
}
const $input_label__OR__clicked = /*@__PURE__*/ _or_setup("__tests__/tags/boom.marko/setup/input_label+clicked#2", 6, ($scope) => _text($scope["#text/1"], $scope.clicked ? fail($scope.input_label) : $scope.input_label));
const $clicked = /*@__PURE__*/ _fill("__tests__/tags/boom.marko/fill/clicked#1", /*@__PURE__*/ _fill_let("clicked/5", $input_label__OR__clicked));
const $setup__script = _script("__tests__/tags/boom.marko/effect#0", ($scope) => _on($scope["#button/0"], "click", function() {
	$clicked($scope, true);
}));
function $setup$1($scope) {
	$clicked($scope, false);
	$setup__script($scope);
}
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__OR__clicked);
const $input$1 = ($scope, input) => $input_label($scope, input.label);
var boom_default = /*@__PURE__*/ _template("__tests__/tags/boom.marko", $template$1, $walks$1, $setup$1, $input$1);

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $placeholder_content = _content_resume("__tests__/template.marko/content#3", "loading");
const $try_content2__item = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/item#2", "item/5", ($scope) => $input_label($scope["#childScope/0"], $scope._.item));
const $try_content2__setup = ($scope) => {
	$try_content2__item($scope);
	$setup$1($scope["#childScope/0"]);
};
const $for_content__try = /*@__PURE__*/ _try("#text/0", $template$1, /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1), $try_content2__setup, $placeholder_content);
const $for_content__setup = $for_content__try;
const $for_content__item__closure = /*@__PURE__*/ _closure($try_content2__item);
const $for_content__item = /*@__PURE__*/ _const("item", $for_content__item__closure);
const $for_content__$params = $for_content__item;
const $catch_content__$params = ($scope, err) => _text($scope["#text/0"], err?.message);
const $catch_content = _content_resume("__tests__/template.marko/content#1", "<b> </b>", "D ", 0, $catch_content__$params);
const $try_content__for = /*@__PURE__*/ _for_of_unkeyed("#text/0", "<!><!><!>", "b%", $for_content__setup, $for_content__$params);
const $try_content__input_items = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_items#0", "input_items/4", ($scope) => $try_content__for($scope, [$scope._.input_items]));
const $try_content__setup = $try_content__input_items;
const $try = /*@__PURE__*/ _try("#text/0", "<!><!><!>", "b%", $try_content__setup, 0, $catch_content);
const $setup = $try;
const $input = ($scope, input) => $input_items($scope, input.items);
const $input_items__closure = /*@__PURE__*/ _closure($try_content__input_items);
const $input_items = /*@__PURE__*/ _const("input_items", $input_items__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

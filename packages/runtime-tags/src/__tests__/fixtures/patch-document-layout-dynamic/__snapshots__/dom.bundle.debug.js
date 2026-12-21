// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $Blog_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#3", "input_label/8", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#5", 1);
const $Blog_content__setup = $Blog_content__input_label;
const $Blog_content = _content_resume("__tests__/template.marko/content#2", "<html lang=fr><head><title>Blog</title></head><body><p> </p></body></html>", "DbE ", $Blog_content__setup);
const $Shop_content__input_label = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_label#1", "input_label/8", ($scope) => _text($scope["#text/0"], $scope._.input_label), 0, "__tests__/template.marko/subscribers/input_label#5", 0);
const $Shop_content__setup = $Shop_content__input_label;
const $Shop_content = _content_resume("__tests__/template.marko/content#0", "<html lang=en><head><title>Shop</title></head><body><p> </p></body></html>", "DbE ", $Shop_content__setup);
const $dynamicTag = /*@__PURE__*/ _dynamic_tag("#text/0");
const $input_shop__OR__Shop__OR__Blog = /*@__PURE__*/ _or_setup("__tests__/template.marko/setup/input_shop+Shop+Blog#4", 7, ($scope) => $dynamicTag($scope, $scope.input_shop ? $scope.Shop : $scope.Blog), 2);
const $Shop = /*@__PURE__*/ _const("Shop", $input_shop__OR__Shop__OR__Blog);
const $Blog = /*@__PURE__*/ _const("Blog", $input_shop__OR__Shop__OR__Blog);
function $setup($scope) {
	$Shop($scope, { content: $Shop_content($scope) });
	$Blog($scope, { content: $Blog_content($scope) });
}
const $input_shop = /*@__PURE__*/ _const("input_shop", $input_shop__OR__Shop__OR__Blog);
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_shop($scope, input.shop);
};
const $input_label__closure = /*@__PURE__*/ _closure($Shop_content__input_label, $Blog_content__input_label);
const $input_label = /*@__PURE__*/ _const("input_label", $input_label__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", $setup, $input);

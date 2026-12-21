// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = ($_) => {};
let $load_Shop_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:shop.marko.setup.mjs"));
let $load_Shop_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:shop.marko.input_label.mjs"), "ready:__tests__/shop.marko");
let $load_Blog_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:blog.marko.setup.mjs"));
let $load_Blog_tag_input_label = /*@__PURE__*/ _load_signal(($_) => import("./v:blog.marko.input_label.mjs"), "ready:__tests__/blog.marko");
const $else_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#3", /*@__PURE__*/ _if_closure("#text/0", 1, ($scope) => $load_Blog_tag_input_label($scope["#childScope/1"], $scope._.input_label)));
const $else_content__setup = ($scope) => {
	$else_content__input_label._($scope);
	$load_Blog_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $if_content__input_label = /*@__PURE__*/ _register("__tests__/template.marko/setup/input_label#1", /*@__PURE__*/ _if_closure("#text/0", 0, ($scope) => $load_Shop_tag_input_label($scope["#childScope/1"], $scope._.input_label)));
const $if_content__setup = ($scope) => {
	$if_content__input_label._($scope);
	$load_Shop_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
};
const $if = /*@__PURE__*/ _if("#text/0", "<!><!><!>", "b%/&", $if_content__setup, "<!><!><!>", "b%/&", $else_content__setup);
const $input_shop = ($scope, input_shop) => $if($scope, input_shop ? 0 : 1);
const $input = ($scope, input) => {
	$input_shop($scope, input.shop);
	$input_label($scope, input.label);
};
const $input_label = /*@__PURE__*/ _const("input_label", ($scope) => {
	$if_content__input_label($scope);
	$else_content__input_label($scope);
});
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, "b%c", 0, $input);

// blog.marko
const $template = "<!><html lang=fr><head><title>Blog</title></head><body><p> </p></body></html>";
const $walks = "bDbE n";
const $setup = ($_) => {};
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var blog_default = /*@__PURE__*/ _template("__tests__/blog.marko", $template, $walks, 0, $input);

// shop.marko
const $template = "<!><html lang=en><head><title>Shop</title></head><body><p> </p></body></html>";
const $walks = "bDbE n";
const $setup = ($_) => {};
const $input_label = ($scope, input_label) => _text($scope["#text/0"], input_label);
const $input = ($scope, input) => $input_label($scope, input.label);
var shop_default = /*@__PURE__*/ _template("__tests__/shop.marko", $template, $walks, 0, $input);

// v:blog.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];

// v:shop.marko.setup.js
const _ = [
	$template,
	$walks,
	$setup
];

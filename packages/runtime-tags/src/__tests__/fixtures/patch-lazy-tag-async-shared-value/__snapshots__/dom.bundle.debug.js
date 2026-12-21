// child.marko
const $template = "<div></div>";
const $walks = " b";
const $setup = ($_) => {};
const $input_name__OR__input_item__script = _script_patch(_filled_id("__tests__/child.marko/effect/input_name+input_item#0 input_name input_item"), ($scope) => document.querySelector("." + $scope.input_name).dataset.item = JSON.stringify($scope.input_item));
const $input_name__OR__input_item = /*@__PURE__*/ _or_setup("__tests__/child.marko/setup/input_name+input_item#1", 5, $input_name__OR__input_item__script);
const $input_name = /*@__PURE__*/ _const("input_name", ($scope) => {
	_attr_class($scope["#div/0"], $scope.input_name);
	$input_name__OR__input_item($scope);
});
const $input_item = /*@__PURE__*/ _const("input_item", $input_name__OR__input_item);
const $input = ($scope, input) => {
	$input_name($scope, input.name);
	$input_item($scope, input.item);
};
var child_default = /*@__PURE__*/ _template("__tests__/child.marko", $template, " b", 0, $input);

// template.marko
const $template = "<main><!><!></main>";
const $walks = "D%/&b%l";
let $load_Child_setup = /*@__PURE__*/ _load_setup(($_) => import("./v:child.marko.setup.mjs"));
let $load_Child_tag_input_name = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_name.mjs"), "ready:__tests__/child.marko");
let $load_Child_tag_input_item = /*@__PURE__*/ _load_signal(($_) => import("./v:child.marko.input_item.mjs"), "ready:__tests__/child.marko");
const $placeholder_content = _content_resume("__tests__/template.marko/content#2", "loading");
const $await_content__item = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/item#1", "item/9", ($scope) => $load_Child_tag_input_item($scope["#childScope/2"], $scope._._.item), ($scope) => $scope._._);
const $await_content__setup = ($scope) => {
	$await_content__item($scope);
	$load_Child_setup($scope, $scope["#childScope/2"], $scope["#text/1"]);
	$load_Child_tag_input_name($scope["#childScope/2"], "c");
};
const $await_content__$params = ($scope, value) => _text($scope["#text/0"], value);
const $await_content = /*@__PURE__*/ _await_content("#text/0", "<span> </span><!><!>", "D l%/&", $await_content__setup);
const $try_content__await_promise = /*@__PURE__*/ _await_promise("#text/0", $await_content__$params);
const $try_content__input_promise = /*@__PURE__*/ _closure_get_setup("__tests__/template.marko/subscribe/input_promise#0", "input_promise/8", ($scope) => $try_content__await_promise($scope, $scope._.input_promise));
const $try_content__setup = ($scope) => {
	$try_content__input_promise($scope);
	$await_content($scope);
};
const $item__closure = /*@__PURE__*/ _closure($await_content__item);
const $item = /*@__PURE__*/ _const("item", ($scope) => {
	$load_Child_tag_input_item($scope["#childScope/1"], $scope.item);
	$item__closure($scope);
});
const $input_label = ($scope, input_label) => $item($scope, { label: input_label });
const $try = /*@__PURE__*/ _try("#text/2", "<!><!><!>", "b%", $try_content__setup, $placeholder_content);
function $setup($scope) {
	$load_Child_setup($scope, $scope["#childScope/1"], $scope["#text/0"]);
	$load_Child_tag_input_name($scope["#childScope/1"], "a");
	$try($scope);
}
const $input = ($scope, input) => {
	$input_label($scope, input.label);
	$input_promise($scope, input.promise);
};
const $input_promise__closure = /*@__PURE__*/ _closure($try_content__input_promise);
const $input_promise = /*@__PURE__*/ _const("input_promise", $input_promise__closure);
var template_default = /*@__PURE__*/ _template("__tests__/template.marko", $template, $walks, $setup, $input);

// v:child.marko.setup.js
const _ = [
	$template,
	" b",
	$setup
];
